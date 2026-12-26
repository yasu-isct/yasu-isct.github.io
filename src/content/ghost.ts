// Ghost in the Crowd — hackathon team work (3 people). Every statement here is checked against the
// published source (github.com/yasu-isct/ghost-in-the-crowd) or was given by the author; nothing is measured
// that the repository does not show. Clips and screens: rule-only mode (--no-ai --seed 7), no API key.
import type { Lang } from '../i18n/ui';

type L = Record<Lang, string>;

export const ghost = {
  name: 'Ghost in the Crowd',
  nameJa: '群衆の中の亡霊',
  repo: 'https://github.com/yasu-isct/ghost-in-the-crowd',
  stack: ['Python', 'pygame-ce', 'Azure OpenAI'],
  eyebrow: { ja: 'HACKATHON WORK / 3人チーム', zh: 'HACKATHON WORK / 3 人团队', en: 'HACKATHON WORK / TEAM OF 3' } as L,
  headline: {
    ja: '<span class="ph">AIに見張られながら、</span><span class="ph">NPCのふりをして</span><span class="ph">逃げる。</span>',
    zh: '<span class="ph">在 AI 的监视下，</span><span class="ph">装成 NPC 逃出去。</span>',
    en: '<span class="ph">Act like an NPC.</span> <span class="ph">The AI is watching.</span>',
  } as L,
  lead: {
    ja: '「逆チューリング」をテーマにした、ターン制のステルスゲームです。AIのボスが「誰が人間か」を見抜こうとする館で、プレイヤーは決まった規則で動く4体の怪異にまぎれ、出口を目指します。',
    zh: '以「逆图灵」为主题的回合制潜行游戏。在这座洋馆里，AI Boss 要找出「谁是人类」；玩家混在 4 个按固定规则行动的怪物中间，朝出口走。',
    en: 'A turn-based stealth game on the theme of a reverse Turing test. In this mansion an AI boss tries to work out who the human is; you hide among four monsters that each move by a fixed rule and head for the exit.',
  } as L,
  meta: {
    ja: '2026-10-31 → 11-02 · スクウェア・エニックス 生成AIハッカソン · 3人チームの作品',
    zh: '2026-10-31 → 11-02 · SQUARE ENIX 生成式 AI 黑客松 · 3 人团队作品',
    en: '2026-10-31 → 11-02 · Generative-AI hackathon hosted by Square Enix · built by a team of three',
  } as L,
  github: { ja: 'GitHub でコードを見る', zh: '在 GitHub 看代码', en: 'View the code on GitHub' } as L,
  back: { ja: '成果物の一覧へ', zh: '回到成果列表', en: 'All works' } as L,

  clipMain: {
    alt: {
      ja: 'プレイ動画：見られている間はその場で回転をくり返し、「今だ、逃げろ！」の合図のあとに出口へ進む',
      zh: '试玩动图：被监视时原地转圈，出现「今だ、逃げろ！」提示后朝出口走',
      en: 'Gameplay clip: the player keeps turning on the spot while watched, then heads for the exit after the “run now” alert',
    } as L,
    caption: {
      ja: '見られている間は「3回右に回って1歩」という規則をまね、見張りが外れた合図（今だ、逃げろ！）が出たら出口へ進みます。14秒・音なし。',
      zh: '被监视时模仿「右转 3 次再走 1 步」的规则；出现监视移开的提示（今だ、逃げろ！）后朝出口走。14 秒，无声。',
      en: 'While watched, the player copies the rule “turn right three times, then one step”. When the alert says the boss is looking elsewhere, they move toward the exit. 14 s, no sound.',
    } as L,
  },
  clipRush: {
    alt: {
      ja: 'プレイ動画：出口へまっすぐ進み、疑惑が100になってゲームオーバーになる',
      zh: '试玩动图：直奔出口，疑惑值到 100 后游戏结束',
      en: 'Gameplay clip: the player walks straight to the exit, suspicion reaches 100 and the game ends',
    } as L,
    caption: {
      ja: '出口へまっすぐ急いだ場合。疑惑が一気に上がり、9行動で人間だと見抜かれます。',
      zh: '直奔出口的情况：疑惑值迅速上升，第 9 步就被识破。',
      en: 'Heading straight for the exit: suspicion climbs fast and the player is caught on the ninth action.',
    } as L,
  },
  mediaNote: {
    ja: '動画と画面は、APIキーを使わないルール判定モードで撮影しました（公開しているコードをそのまま実行）。',
    zh: '动图和截图都是在不用 API key 的规则判定模式下录的（直接运行公开的代码）。',
    en: 'Clips and screens were captured in rule-only mode, without an API key, by running the published code as it is.',
  } as L,

  howTitle: { ja: '遊び方', zh: '玩法', en: 'How it plays' } as L,
  how: [
    {
      t: { ja: 'まぎれる', zh: '混进去', en: 'Blend in' } as L,
      d: {
        ja: '館には、決まった規則で動く4体の怪異がいます（ランダム／壁沿い／3回回って1歩／直進して反転）。プレイヤーは5体目です。',
        zh: '洋馆里有 4 个按固定规则行动的怪物（随机／贴墙走／转 3 次走 1 步／直走碰墙折返）。玩家是第 5 个。',
        en: 'Four monsters move by fixed rules: random, follow the wall, three turns then a step, straight until a wall. You are the fifth figure.',
      } as L,
    },
    {
      t: { ja: '視線を確かめる', zh: '看清视线', en: 'Check who is watched' } as L,
      d: {
        ja: 'ボスが同時に見張るのは3体だけです。10行動ごとに、見張る相手を選び直します。',
        zh: 'Boss 同时只盯 3 个，每 10 步重新选一次监视对象。',
        en: 'The boss watches only three figures at a time and picks again every ten actions.',
      } as L,
    },
    {
      t: { ja: '演技か、前進かを決める', zh: '决定演还是走', en: 'Act, or move' } as L,
      d: {
        ja: '見られている間に規則を外れて出口へ急ぐと「疑惑」が上がり、100で負けです。見られていない間の行動は判定されません。',
        zh: '被盯着的时候不守规则、直奔出口，「疑惑」就会上升，到 100 就输。没被盯着的时候，行动不会被判定。',
        en: 'Break the rule and rush the exit while watched and suspicion rises; at 100 you lose. Actions taken while unwatched are not judged.',
      } as L,
    },
  ],
  controls: {
    ja: '操作：矢印キー / WASD で移動、E で右に回転、Space で待機。',
    zh: '操作：方向键 / WASD 移动，E 右转，Space 原地等待。',
    en: 'Controls: arrow keys / WASD to move, E to turn right, Space to wait.',
  } as L,

  shotsTitle: { ja: '画面', zh: '截图', en: 'Screens' } as L,
  // two 4:3 play screens first, then the three 16:9 scene screens, so each row has one height
  shots: [
    { src: '/media/ghost/suspect.webp', w: 1320, h: 960,
      label: { ja: 'プレイ画面：疑惑が上がり始めたところ', zh: '游戏画面：疑惑值开始上升', en: 'In play: suspicion starts to rise' } as L,
      alt: { ja: 'プレイ画面。左に館のマップ、右に4体の規則とプレイヤーの疑惑ゲージ、ボスの見立てが並ぶ', zh: '游戏画面：左侧是洋馆地图，右侧是 4 个怪物的规则、玩家的疑惑值和 Boss 的判断', en: 'Play screen: the mansion map on the left; the four rules, the suspicion gauge and the boss’s reading on the right' } as L },
    { src: '/media/ghost/alert-unwatched.webp', w: 1320, h: 960,
      label: { ja: '見張りが外れた合図', zh: '监视移开的提示', en: 'The boss looks away' } as L,
      alt: { ja: '「今だ、逃げろ！」という赤い文字の通知', zh: '红字提示「今だ、逃げろ！」', en: 'A red alert telling the player to run now' } as L },
    { src: '/media/ghost/title.jpg', w: 1320, h: 744,
      label: { ja: 'タイトル', zh: '标题画面', en: 'Title' } as L,
      alt: { ja: 'タイトル画面。夜の洋館と Ghost in the Crowd の文字', zh: '标题画面：夜晚的洋馆和 Ghost in the Crowd 字样', en: 'Title screen: a mansion at night and the words Ghost in the Crowd' } as L },
    { src: '/media/ghost/defeat.jpg', w: 1320, h: 744,
      label: { ja: '見抜かれたとき', zh: '被识破', en: 'Caught' } as L,
      alt: { ja: 'ゲームオーバー画面。行動数9、最終疑惑100/100', zh: '游戏结束画面：行动数 9，最终疑惑 100/100', en: 'Game-over screen: 9 actions, final suspicion 100/100' } as L },
    { src: '/media/ghost/victory.jpg', w: 1320, h: 744,
      label: { ja: '脱出成功', zh: '逃脱成功', en: 'Escaped' } as L,
      alt: { ja: '脱出成功の画面。行動数98、最終疑惑0/100', zh: '逃脱成功画面：行动数 98，最终疑惑 0/100', en: 'Escape screen: 98 actions, final suspicion 0/100' } as L },
  ],

  aiTitle: { ja: 'AIの設計：難しかった点と解決', zh: 'AI 的设计：难点与解决办法', en: 'AI design: three problems and what we did' } as L,
  aiIntro: {
    ja: 'ボスは「ゲーム側のルール判定」と「生成AI」の2つを組み合わせて動きます。',
    zh: 'Boss 由「游戏一侧的规则判定」和「生成式 AI」两部分组合而成。',
    en: 'The boss combines rule-based judging inside the game with a generative model.',
  } as L,
  labels: {
    problem: { ja: '難しかった点', zh: '难点', en: 'Problem' } as L,
    fix: { ja: '解決', zh: '解决', en: 'What we did' } as L,
  },
  ai: [
    {
      n: '01',
      problem: { ja: '毎回AIを呼ぶと、ゲームが止まる。', zh: '每一步都调用 AI，游戏会卡住。', en: 'Calling the model on every step stalls the game.' } as L,
      fix: {
        ja: '1行動ごとの判定はゲーム側のルールで行い、生成AIを呼ぶのは10行動に1回だけにしました。通信は別スレッドで行い、15秒で打ち切り、合計3回まで問い合わせます。',
        zh: '每一步的判定交给游戏一侧的规则，生成式 AI 每 10 步才调用一次。请求放在另一个线程，15 秒超时，最多共问 3 次。',
        en: 'Each action is judged by rules in the game; the model is called once every ten actions. The request runs on a separate thread, times out at 15 s and is attempted at most three times.',
      } as L,
    },
    {
      n: '02',
      problem: { ja: 'AIの返事は、そのままでは使えない。', zh: 'AI 的输出不能直接拿来用。', en: 'The model’s reply cannot be used as it comes.' } as L,
      fix: {
        ja: '返事はJSONで受け取り、ゲーム側で検証してから使います。観察していない個体への判定や、候補にない値は受け付けません。疑惑の増減は −8〜＋12 の範囲に収めます。',
        zh: '输出用 JSON 接收，由游戏一侧校验后才采用。对没观察的对象下的判定、候选之外的值一律不收；疑惑值的增减限制在 −8〜＋12。',
        en: 'The reply arrives as JSON and is validated by the game before use. Verdicts on figures that were not observed and values outside the offered options are rejected; a change in suspicion is clamped to −8…+12.',
      } as L,
    },
    {
      n: '03',
      problem: { ja: 'つながらないと、遊べなくなる。', zh: '连不上就没法玩。', en: 'No connection would mean no game.' } as L,
      fix: {
        ja: 'キーがないとき、通信に失敗したとき、返事が検証を通らなかったときは、ルール判定だけで続けます。APIキーなしでも最後まで遊べます。',
        zh: '没有 key、请求失败、或输出没通过校验时，只用规则判定继续。没有 API key 也能玩到最后。',
        en: 'Without a key, on a failed request or a reply that fails validation, the game continues on rules alone. It can be played to the end with no API key.',
      } as L,
    },
  ],
  evidenceTitle: { ja: 'AIに渡すのは「正体」ではなく「証拠」', zh: '交给 AI 的不是「身份」，而是「证据」', en: 'The model gets evidence, not identities' } as L,
  evidence: {
    ja: '生成AIには、個体のIDと観察した足取り（行動の種類、位置と向き、出口までの距離、各規則との一致）だけを渡します。どれがプレイヤーかは渡しません。AIは足取りだけを手がかりに判断します。',
    zh: '交给生成式 AI 的只有个体 ID 和观察到的行动记录（行动种类、位置与朝向、到出口的距离、与各规则的吻合情况），不告诉它哪个是玩家。AI 只能凭行动来判断。',
    en: 'The model receives only figure IDs and what was observed: the kind of action, position and facing, distance to the exit, and how well each rule fits. It is never told which figure is the player and has to judge from movement alone.',
  } as L,
  flow: [
    { ja: '1行動ごと：ゲーム側のルール判定', zh: '每一步：游戏一侧的规则判定', en: 'Every action: rules in the game' },
    { ja: '10行動ごと：観察記録だけを生成AIへ', zh: '每 10 步：只把观察记录发给生成式 AI', en: 'Every 10 actions: observations go to the model' },
    { ja: '返事をゲーム側で検証', zh: '游戏一侧校验输出', en: 'The game validates the reply' },
    { ja: '通れば採用／通らなければルール判定で続行', zh: '通过则采用／不通过则用规则判定继续', en: 'Accepted if valid; otherwise rules carry on' },
  ] as L[],

  roleTitle: { ja: '担当範囲', zh: '我负责的部分', en: 'My part' } as L,
  roleIntro: {
    ja: '3人チームで制作しました。このうち私が担当したのは次の部分です。',
    zh: '这是 3 人团队的作品。其中我负责的是下面这些。',
    en: 'Built by a team of three. My part was the following.',
  } as L,
  role: [
    { ja: 'AIロジックの設計（ルール判定と生成AIの役割分担、判定の条件）', zh: 'AI 逻辑设计（规则判定与生成式 AI 的分工、判定条件）', en: 'AI logic design: how rules and the model divide the work, and the judging conditions' },
    { ja: 'APIとの連携（Azure OpenAI の呼び出し、返事の検証、つながらないときの切り替え）', zh: 'API 对接（调用 Azure OpenAI、校验输出、连不上时切回规则判定）', en: 'API integration: calling Azure OpenAI, validating replies, falling back when it is unreachable' },
    { ja: 'ゲームメカニクスの設計', zh: '游戏机制设计', en: 'Game mechanics design' },
    { ja: '仕様書と、チームでAIエージェントを使って開発するためのルールづくりを主導', zh: '主导编写规格书，以及团队使用 AI Agent 开发的规则', en: 'Led the writing of the spec and of the team’s rules for developing with AI agents' },
  ] as L[],

  noticeTitle: { ja: '利用について', zh: '使用说明', en: 'Use' } as L,
  notice: {
    ja: 'ハッカソンで制作した版です。このままの商用利用はできません。',
    zh: '这是在黑客松上制作的版本，不能直接用于商业用途。',
    en: 'This is the version built at the hackathon. It may not be used commercially as it is.',
  } as L,
  runNote: {
    ja: '起動方法とファイル構成は、GitHub の README にまとめています。音声ファイルは公開版に含めていません。',
    zh: '启动方法和文件结构写在 GitHub 的 README 里。公开版不包含音频文件。',
    en: 'How to run it and the file layout are in the README on GitHub. Audio files are not included in the published version.',
  } as L,

  card: {
    kicker: { ja: 'HACKATHON / 3人チーム', zh: 'HACKATHON / 3 人团队', en: 'HACKATHON / TEAM OF 3' } as L,
    line: {
      ja: 'AIのボスに見張られながら、NPCのふりをして館から逃げるターン制ステルスゲーム。AIロジックの設計とAPI連携を担当しました。',
      zh: '在 AI Boss 的监视下装成 NPC 逃出洋馆的回合制潜行游戏。我负责 AI 逻辑设计和 API 对接。',
      en: 'A turn-based stealth game: act like an NPC while an AI boss watches. I designed the AI logic and the API integration.',
    } as L,
    more: { ja: '作品ページを見る', zh: '看作品页', en: 'Open the work page' } as L,
  },
};
