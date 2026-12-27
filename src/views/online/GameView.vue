<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { useRoomStore } from '../../stores/room.js'
import PopButton from '../../components/PopButton.vue'
import PlayerAvatar from '../../components/PlayerAvatar.vue'
import CardsOnTable from '../../components/CardsOnTable.vue'
import Icon from '../../components/Icon.vue'

const room = useRoomStore()
const draft = ref('')
const guessDraft = ref('')

const TABS = [
  { id: 'players', icon: 'users', label: 'Players' },
  { id: 'history', icon: 'clock', label: 'History' },
  { id: 'chat', icon: 'chat', label: 'Chat' },
  { id: 'board', icon: 'trophy', label: 'Board' },
]

const chatBox = ref(null)
const pane = ref(null)

// The cards list is long, so a freshly opened tab can land below the fold.
// Bring whichever pane you picked up to where you are looking.
watch(
  () => room.tab,
  async () => {
    await nextTick()
    pane.value?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  },
)
// Keep the newest message in view when one arrives while you are reading.
watch(
  () => [room.chat.length, room.tab],
  async () => {
    if (room.tab !== 'chat') return
    await nextTick()
    chatBox.value?.scrollTo({ top: chatBox.value.scrollHeight, behavior: 'smooth' })
  },
)

function sendChat() {
  room.sendChat()
}

const activeName = computed(() => room.players[room.activeUid]?.name ?? '')
const pendingAsker = computed(() =>
  room.pending ? (room.players[room.pending.askerUid]?.name ?? '') : '',
)

/**
 * Your own questions and answers, newest first — plus the moment somebody
 * else cracked theirs, because the race is everybody's business. What other
 * players were told is theirs to know, and only clutters your own deduction.
 */
const feed = computed(() =>
  [...room.history]
    .filter((h) => h.uid === room.me || (h.type === 'guess' && h.correct))
    .reverse(),
)
const hiddenCount = computed(() => room.history.length - feed.value.length)

function ago(at) {
  if (!at) return 'just now'
  const s = Math.max(0, Math.round((Date.now() - at) / 1000))
  if (s < 60) return `${s}s ago`
  return `${Math.round(s / 60)}m ago`
}

function submitAsk() {
  const q = draft.value.trim()
  if (!q) return
  room.ask(q)
  draft.value = ''
}

function submitGuess() {
  const g = guessDraft.value.trim()
  if (!g) return
  room.guess(g)
  guessDraft.value = ''
}
</script>

<template>
  <div class="flex flex-1 flex-col pb-24">
    <!-- Player strip -->
    <div class="-mx-4 overflow-x-auto px-4 no-bar">
      <div class="flex w-max gap-3 pb-1">
        <div
          v-for="uid in room.order"
          :key="uid"
          class="flex w-[72px] flex-col items-center gap-1"
        >
          <div class="relative">
            <PlayerAvatar
              :seed="uid"
              :size="54"
              :ring="
                room.players[uid]?.online === false
                  ? 'dim'
                  : room.room.progress?.[uid]?.solved
                    ? 'done'
                    : uid === room.activeUid
                      ? 'turn'
                      : ''
              "
            />
            <span
              v-if="uid === room.activeUid"
              class="absolute -bottom-1.5 left-1/2 -translate-x-1/2 rounded-md bg-sunny px-1.5 py-px font-display text-[0.6rem] font-bold text-ink"
              >TURN</span
            >
            <span
              v-else-if="room.room.progress?.[uid]?.solved"
              class="absolute -bottom-1.5 left-1/2 -translate-x-1/2 rounded-md bg-grass px-1.5 py-px font-display text-[0.6rem] font-bold text-white"
              >DONE</span
            >
          </div>
          <p
            class="mt-1 w-full truncate text-center font-display text-xs font-semibold"
            :class="room.players[uid]?.online === false ? 'text-white/40' : 'text-white'"
          >
            {{ uid === room.me ? 'You' : room.players[uid]?.name }}
          </p>
          <p class="font-display text-xs font-bold text-sunny">
            <Icon name="star" :size="12" class="inline" />
            {{ room.room.progress?.[uid]?.score ?? 0 }}
          </p>
        </div>
      </div>
    </div>

    <!-- Turn card -->
    <div class="card mt-4 p-4">
      <template v-if="room.isMyTurn">
        <div class="flex items-center justify-between gap-2">
          <h2 class="font-display text-2xl font-bold text-coral">Your turn!</h2>
          <div class="flex items-center gap-2">
            <span
              v-if="room.secondsLeft !== null"
              class="pill"
              :class="
                room.secondsLeft <= 10 ? 'bg-coral text-white' : 'bg-surface-sink text-violet-700'
              "
            >
              <Icon name="clock" :size="14" /> {{ room.secondsLeft }}s
            </span>
            <span class="pill bg-surface-sink text-violet-700">
              <Icon name="star" :size="14" /> {{ room.myWorth }}
            </span>
          </div>
        </div>

        <p
          v-if="room.pending"
          class="mt-3 rounded-2xl bg-surface px-3 py-2.5 text-sm font-semibold text-ink-soft"
        >
          Waiting on {{ room.players[room.pending.answererUid]?.name }} to
          {{ room.pendingIsGuess ? 'rule on' : 'answer' }}
          “{{ room.pendingIsGuess ? room.pending.guess : room.pending.question }}”…
        </p>

        <template v-else>
          <div class="mt-3 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              class="rounded-2xl bg-sky p-3 text-left text-white shadow-[0_5px_0_theme(colors.sky.deep)] transition active:translate-y-[3px] active:shadow-[0_2px_0_theme(colors.sky.deep)]"
              @click="room.composing = true"
            >
              <span class="grid h-8 w-8 place-items-center rounded-xl bg-white/25">
                <Icon name="help" :size="18" />
              </span>
              <p class="mt-2 font-display text-base font-bold leading-tight">Ask question</p>
              <p class="mt-0.5 text-xs leading-snug text-white/85">Costs 1 point</p>
            </button>
            <button
              type="button"
              class="rounded-2xl bg-tangerine p-3 text-left text-white shadow-[0_5px_0_theme(colors.tangerine.deep)] transition active:translate-y-[3px] active:shadow-[0_2px_0_theme(colors.tangerine.deep)]"
              @click="room.guessing = true"
            >
              <span class="grid h-8 w-8 place-items-center rounded-xl bg-white/25">
                <Icon name="bulb" :size="18" />
              </span>
              <p class="mt-2 font-display text-base font-bold leading-tight">Make a guess</p>
              <p class="mt-0.5 text-xs leading-snug text-white/85">Wrong costs 2</p>
            </button>
          </div>

          <button
            type="button"
            class="mt-2.5 flex w-full items-center justify-center gap-2 rounded-2xl bg-surface py-2.5 font-display text-sm font-bold text-violet-700 disabled:opacity-40"
            :disabled="room.filmsLeft <= 0"
            @click="room.showFilm()"
          >
            <Icon name="film" :size="17" /> Reveal one of my films · costs 3
          </button>
          <button
            type="button"
            class="mt-2 w-full rounded-2xl py-2 font-display text-sm font-bold text-ink-faint transition hover:text-coral"
            @click="room.skipTurn()"
          >
            Stuck? Skip my turn — costs nothing
          </button>
          <p class="mt-1 text-center text-xs font-semibold text-ink-faint">
            Round {{ room.roundNo }} of {{ room.roundsTotal }} ·
            {{ room.placesLeft }} more can still finish
          </p>
        </template>
      </template>

      <template v-else>
        <div class="flex items-center gap-3">
          <PlayerAvatar :seed="room.activeUid ?? 'x'" :size="42" ring="turn" />
          <div class="min-w-0">
            <h2 class="truncate font-display text-xl font-bold text-ink">
              {{ activeName }}'s turn
            </h2>
            <p class="text-sm font-semibold text-ink-soft">
              {{ room.pending ? 'Question on the table' : 'Thinking…' }}
            </p>
          </div>
        </div>
        <div class="mt-3 flex items-center justify-between gap-2 rounded-2xl bg-surface px-3 py-2.5">
          <span class="text-sm font-semibold text-ink-soft">They are holding</span>
          <span
            class="truncate rounded-full bg-violet-500 px-3 py-1 font-display text-sm font-bold text-white"
          >
            {{ room.secretOf(room.activeUid)?.actor ?? '—' }}
          </span>
        </div>
        <button
          v-if="room.isHost && room.canSkip"
          type="button"
          class="mt-2 w-full rounded-2xl bg-surface py-2 font-display text-sm font-bold text-ink-soft transition hover:text-coral"
          @click="room.skipTurn()"
        >
          Move it along — skip {{ activeName }}'s turn
        </button>
        <p class="mt-2 text-xs font-semibold text-ink-faint">
          Round {{ room.roundNo }} of {{ room.roundsTotal }} ·
          {{ room.placesLeft }} more can still finish
          <span v-if="room.secondsLeft !== null"> · {{ room.secondsLeft }}s left</span>
        </p>
      </template>
    </div>

    <CardsOnTable class="mt-3" />

    <!-- My revealed films -->
    <div v-if="room.myFilms.length" class="card mt-3 p-4">
      <h3 class="font-display text-sm font-bold uppercase tracking-wide text-ink-faint">
        Films you paid for
      </h3>
      <div class="mt-2 flex flex-wrap gap-2">
        <span
          v-for="f in room.myFilms"
          :key="f"
          class="rounded-full bg-violet-500 px-3 py-1 font-display text-sm font-semibold text-white"
          >{{ f }}</span
        >
      </div>
    </div>

    <!-- Tab panes -->
    <div ref="pane" class="card mt-3 flex-1 scroll-mt-4 p-4">
      <template v-if="room.tab === 'history'">
        <div class="flex items-baseline justify-between">
          <h3 class="flex items-center gap-2 font-display text-lg font-bold text-ink">
            <Icon name="clock" :size="20" class="text-violet-600" /> Your questions
          </h3>
          <span class="text-xs font-semibold text-ink-faint">
            {{ feed.length }} entr{{ feed.length === 1 ? 'y' : 'ies' }}
          </span>
        </div>

        <ul v-if="feed.length" class="mt-3 divide-y divide-surface-sink">
          <li v-for="(h, i) in feed" :key="i" class="flex items-start gap-3 py-2.5">
            <PlayerAvatar :seed="h.uid" :size="36" />
            <div class="min-w-0 flex-1">
              <p class="text-xs font-bold text-violet-600">
                {{ h.uid === room.me ? 'You' : h.name }}
                <span class="font-semibold text-ink-faint">· {{ ago(h.at) }}</span>
              </p>
              <p v-if="h.type === 'ask'" class="font-display text-base font-semibold text-ink">
                {{ h.question }}
              </p>
              <p
                v-else-if="h.type === 'film'"
                class="flex items-center gap-1.5 font-display text-base font-semibold text-ink"
              >
                <Icon name="film" :size="16" class="text-violet-600" /> Revealed
                {{ h.film }}
              </p>
              <p
                v-else-if="h.type === 'guess'"
                class="flex items-center gap-1.5 font-display text-base font-semibold text-ink"
              >
                <Icon name="bulb" :size="16" class="text-tangerine" /> Guessed “{{ h.guess }}”
              </p>
              <p
                v-else
                class="flex items-center gap-1.5 font-display text-base font-semibold text-ink-faint"
              >
                <Icon name="clock" :size="16" /> Ran out of time
              </p>
            </div>
            <span
              v-if="h.type === 'ask'"
              class="shrink-0 rounded-full px-3 py-1 font-display text-sm font-bold text-white"
              :class="h.answer === 'yes' ? 'bg-grass' : 'bg-coral'"
              ><Icon :name="h.answer === 'yes' ? 'check' : 'close'" :size="13" :stroke="3" />
              {{ h.answer === 'yes' ? 'YES' : 'NO' }}</span
            >
            <span
              v-else-if="h.type === 'guess'"
              class="shrink-0 rounded-full px-3 py-1 font-display text-sm font-bold text-white"
              :class="h.correct ? 'bg-grass' : 'bg-coral'"
              ><Icon :name="h.correct ? 'check' : 'close'" :size="13" :stroke="3" />
              {{ h.correct ? 'GOT IT' : 'NOPE' }}</span
            >
          </li>
        </ul>
        <p v-else class="mt-6 text-center text-sm font-semibold text-ink-faint">
          Nothing from you yet. The first question is the hardest.
        </p>

        <p
          v-if="hiddenCount"
          class="mt-3 border-t border-surface-sink pt-3 text-center text-xs font-semibold text-ink-faint"
        >
          {{ hiddenCount }} move{{ hiddenCount === 1 ? '' : 's' }} by other players hidden
        </p>
      </template>

      <template v-else-if="room.tab === 'players'">
        <h3 class="flex items-center gap-2 font-display text-lg font-bold text-ink">
          <Icon name="users" :size="20" class="text-violet-600" /> Players
        </h3>
        <ul class="mt-3 space-y-2">
          <li
            v-for="uid in room.order"
            :key="uid"
            class="flex items-center gap-3 rounded-2xl bg-surface px-3 py-2.5"
          >
            <PlayerAvatar :seed="uid" :size="40" />
            <div class="min-w-0 flex-1">
              <p class="truncate font-display text-base font-semibold text-ink">
                {{ uid === room.me ? 'You' : room.players[uid]?.name }}
              </p>
              <p class="text-xs font-semibold text-ink-faint">
                <span v-if="room.players[uid]?.online === false" class="text-coral">offline · </span>
                {{ room.room.progress?.[uid]?.turns ?? 0 }}
                turn{{ (room.room.progress?.[uid]?.turns ?? 0) === 1 ? '' : 's' }} ·
                {{ room.room.progress?.[uid]?.questions ?? 0 }}
                question{{ (room.room.progress?.[uid]?.questions ?? 0) === 1 ? '' : 's' }}
              </p>
            </div>
            <!-- Their card is shown to everyone but them; mine stays hidden. -->
            <span
              v-if="uid !== room.me"
              class="shrink-0 rounded-full bg-violet-500 px-3 py-1 font-display text-sm font-bold text-white"
              >{{ room.secretOf(uid)?.actor }}</span
            >
            <span
              v-else
              class="flex shrink-0 items-center gap-1.5 rounded-full bg-surface-sink px-3 py-1 font-display text-sm font-bold text-ink-faint"
              ><Icon name="eye-off" :size="15" /> hidden</span
            >
            <button
              v-if="room.isHost && uid !== room.me"
              type="button"
              class="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-surface text-ink-faint transition hover:bg-coral hover:text-white"
              :aria-label="`Remove ${room.players[uid]?.name}`"
              :disabled="room.busy"
              @click="room.kick(uid)"
            >
              <Icon name="close" :size="15" :stroke="2.6" />
            </button>
          </li>
        </ul>
      </template>

      <template v-else-if="room.tab === 'chat'">
        <h3 class="flex items-center gap-2 font-display text-lg font-bold text-ink">
          <Icon name="chat" :size="20" class="text-violet-600" /> Chat
        </h3>

        <div ref="chatBox" class="mt-3 max-h-[42vh] space-y-2 overflow-y-auto no-bar">
          <div
            v-for="(m, i) in room.chat"
            :key="i"
            class="flex items-end gap-2"
            :class="m.uid === room.me ? 'flex-row-reverse' : ''"
          >
            <PlayerAvatar :seed="m.uid" :size="28" />
            <div
              class="max-w-[72%] rounded-2xl px-3 py-2"
              :class="
                m.uid === room.me
                  ? 'rounded-br-md bg-violet-600 text-white'
                  : 'rounded-bl-md bg-surface text-ink'
              "
            >
              <p
                v-if="m.uid !== room.me"
                class="font-display text-xs font-bold text-violet-600"
              >
                {{ m.name }}
              </p>
              <p class="break-words text-sm font-semibold leading-snug">{{ m.text }}</p>
            </div>
          </div>
          <p v-if="!room.chat.length" class="py-6 text-center text-sm font-semibold text-ink-faint">
            Nothing said yet. Talk amongst yourselves.
          </p>
        </div>

        <div class="mt-3 grid grid-cols-[1fr_auto] gap-2">
          <input
            v-model="room.chatDraft"
            type="text"
            maxlength="200"
            placeholder="Say something…"
            class="h-11 w-full rounded-2xl border-2 border-surface-sink bg-surface px-4 font-body text-sm font-semibold text-ink placeholder:font-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none"
            @keyup.enter="sendChat"
          />
          <PopButton tone="violet" size="sm" :disabled="!room.chatDraft.trim()" @click="sendChat">
            Send
          </PopButton>
        </div>
      </template>

      <template v-else>
        <h3 class="flex items-center gap-2 font-display text-lg font-bold text-ink">
          <Icon name="trophy" :size="20" class="text-sunny" /> Leaderboard
        </h3>
        <ol class="mt-3 space-y-2">
          <li
            v-for="(p, i) in room.standings"
            :key="p.uid"
            class="flex items-center gap-3 rounded-2xl px-3 py-2.5"
            :class="i === 0 ? 'bg-sunny/25' : 'bg-surface'"
          >
            <span class="w-5 font-display text-lg font-bold text-ink-faint">{{ i + 1 }}</span>
            <PlayerAvatar :seed="p.uid" :size="36" />
            <span class="min-w-0 flex-1 truncate font-display text-base font-semibold text-ink">
              {{ p.uid === room.me ? 'You' : p.name }}
            </span>
            <span v-if="p.solved" class="text-xs font-bold text-grass">SOLVED</span>
            <span class="font-display text-xl font-bold text-violet-700">{{ p.score }}</span>
          </li>
        </ol>
      </template>
    </div>

    <!-- Answer sheet -->
    <Transition
      enter-active-class="transition duration-300"
      enter-from-class="translate-y-full"
      leave-active-class="transition duration-200"
      leave-to-class="translate-y-full"
    >
      <div
        v-if="room.iAnswer"
        class="fixed inset-x-0 bottom-0 z-40 rounded-t-4xl bg-ink-deep p-4 pb-6 shadow-float safe-b"
      >
        <div class="mx-auto mb-3 h-1.5 w-12 rounded-full bg-white/25" />
        <div class="flex items-start gap-3">
          <PlayerAvatar :seed="room.pending.askerUid" :size="44" />
          <div class="min-w-0 flex-1">
            <p class="text-xs font-bold text-sunny">
              {{ pendingAsker }}
              {{ room.pendingIsGuess ? 'thinks they have it' : 'is asking about their identity' }}
            </p>
            <p class="mt-0.5 font-display text-lg font-bold leading-snug text-white">
              “{{ room.pendingIsGuess ? room.pending.guess : room.pending.question }}”
            </p>
          </div>
          <span
            class="shrink-0 rounded-lg bg-sunny px-2 py-1 text-center font-display text-xs font-bold leading-tight text-ink"
          >
            YOU<br />{{ room.pendingIsGuess ? 'JUDGE' : 'ANSWER' }}
          </span>
        </div>

        <!-- You cannot answer honestly without seeing whose card it is. -->
        <div class="mt-3 flex items-center gap-2 rounded-2xl bg-white/10 px-3 py-2.5">
          <span class="shrink-0 text-xs font-bold uppercase tracking-wide text-white/55">
            {{ pendingAsker }} is
          </span>
          <span class="min-w-0 flex-1 truncate font-display text-xl font-bold text-sunny">
            {{ room.secretOf(room.pending.askerUid)?.actor ?? '—' }}
          </span>
        </div>
        <div v-if="room.pendingIsGuess" class="mt-4 grid grid-cols-2 gap-3">
          <PopButton tone="grass" size="lg" @click="room.judge(true)">
            <Icon name="check" :size="22" :stroke="3" /> Correct
          </PopButton>
          <PopButton tone="coral" size="lg" @click="room.judge(false)">
            <Icon name="close" :size="22" :stroke="3" /> Wrong
          </PopButton>
        </div>

        <template v-else>
          <div class="mt-4 grid grid-cols-2 gap-3">
            <PopButton tone="grass" size="lg" @click="room.answer('yes')">
              <Icon name="check" :size="22" :stroke="3" /> Yes
            </PopButton>
            <PopButton tone="coral" size="lg" @click="room.answer('no')">
              <Icon name="close" :size="22" :stroke="3" /> No
            </PopButton>
          </div>
          <button
            type="button"
            class="mt-3 w-full text-center text-sm font-semibold text-white/50 underline-offset-4 hover:underline"
            @click="room.skipAnswer()"
          >
            Can't answer that yes or no — ask again
          </button>
        </template>
      </div>
    </Transition>

    <!-- Ask sheet -->
    <Transition
      enter-active-class="transition duration-300"
      enter-from-class="translate-y-full"
      leave-active-class="transition duration-200"
      leave-to-class="translate-y-full"
    >
      <div
        v-if="room.composing"
        class="fixed inset-x-0 bottom-0 z-40 rounded-t-4xl bg-white p-4 pb-6 shadow-float safe-b"
      >
        <div class="mx-auto mb-3 h-1.5 w-12 rounded-full bg-surface-sink" />
        <h3 class="font-display text-xl font-bold text-ink">Ask the room</h3>
        <p class="mt-1 text-sm text-ink-soft">
          It has to be answerable with yes or no.
          <strong>{{ room.players[room.answererUid]?.name }}</strong> will answer.
        </p>
        <input
          v-model="draft"
          type="text"
          maxlength="140"
          placeholder="Am I still acting?"
          class="mt-3 h-12 w-full rounded-2xl border-2 border-surface-sink bg-surface px-4 font-body text-base font-semibold text-ink placeholder:font-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none"
          @keyup.enter="submitAsk"
        />
        <div class="mt-3 grid grid-cols-[1fr_auto] gap-2.5">
          <PopButton tone="sky" size="md" :disabled="!draft.trim()" @click="submitAsk">
            Ask it
          </PopButton>
          <PopButton tone="lilac" size="md" @click="room.composing = false">Cancel</PopButton>
        </div>
      </div>
    </Transition>

    <!-- Guess sheet -->
    <Transition
      enter-active-class="transition duration-300"
      enter-from-class="translate-y-full"
      leave-active-class="transition duration-200"
      leave-to-class="translate-y-full"
    >
      <div
        v-if="room.guessing"
        class="fixed inset-x-0 bottom-0 z-40 rounded-t-4xl bg-white p-4 pb-6 shadow-float safe-b"
      >
        <div class="mx-auto mb-3 h-1.5 w-12 rounded-full bg-surface-sink" />
        <h3 class="font-display text-xl font-bold text-ink">Who are you?</h3>
        <p class="mt-1 text-sm text-ink-soft">
          Right and you bank {{ room.myWorth }} points. Wrong costs 2 and the turn.
        </p>
        <input
          v-model="guessDraft"
          type="text"
          maxlength="60"
          placeholder="Name the actor"
          class="mt-3 h-12 w-full rounded-2xl border-2 border-surface-sink bg-surface px-4 font-body text-base font-semibold text-ink placeholder:font-normal placeholder:text-ink-faint focus:border-violet-500 focus:outline-none"
          @keyup.enter="submitGuess"
        />
        <div class="mt-3 grid grid-cols-[1fr_auto] gap-2.5">
          <PopButton tone="tangerine" size="md" :disabled="!guessDraft.trim()" @click="submitGuess">
            That's me
          </PopButton>
          <PopButton tone="lilac" size="md" @click="room.guessing = false">Cancel</PopButton>
        </div>
      </div>
    </Transition>

    <!-- Bottom tabs -->
    <nav
      class="fixed inset-x-0 bottom-0 z-30 border-t border-surface-sink bg-white/95 backdrop-blur safe-b"
    >
      <div class="mx-auto flex max-w-[30rem] items-stretch justify-around px-2 pt-2">
        <button
          v-for="t in TABS"
          :key="t.id"
          type="button"
          class="flex flex-1 flex-col items-center gap-0.5 rounded-2xl py-1.5 transition"
          :class="room.tab === t.id ? 'bg-surface text-violet-700' : 'text-ink-faint'"
          @click="room.openTab(t.id)"
        >
          <span class="relative">
            <Icon :name="t.icon" :size="21" />
            <span
              v-if="t.id === 'chat' && room.unreadChat"
              class="absolute -right-2 -top-1 grid h-4 min-w-[1rem] place-items-center rounded-full bg-coral px-1 font-display text-[0.6rem] font-bold text-white"
              >{{ room.unreadChat > 9 ? '9+' : room.unreadChat }}</span
            >
          </span>
          <span class="font-display text-xs font-semibold">{{ t.label }}</span>
        </button>
      </div>
    </nav>
  </div>
</template>
