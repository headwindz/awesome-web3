import { section, stage, type CourseLesson, type Question } from '../lesson-types'
import { foundations } from './foundations'

const english = foundations[0]

// Saved answers use their numeric positions, so each translation keeps the
// English version's answer order, including the position of the correct answer.
function translateQuestion(
  original: Question,
  question: string,
  correctAnswer: string,
  alternatives: [string, string],
  explanation: string
): Question {
  const answers = [...alternatives]
  answers.splice(original.correct, 0, correctAnswer)
  return { question, answers, correct: original.correct, explanation }
}

export const whyWeb3Zh: CourseLesson = {
  ...english,
  title: '为什么会有 Web3？',
  lead: '从一个协作问题开始：谁来维护记录，谁又能核验记录？',
  objectives: [
    '区分服务及其底层记录',
    '解释共享账本的取舍',
    '判断何时使用普通数据库就足够',
  ],
  sections: [
    section(
      '从一个熟悉的场景说起',
      '想象一家公司运营一款游戏，并记录每件收藏品的归属。公司可以快速更新记录、撤销误操作，并决定哪些应用可以访问记录。玩家相信运营方会维持访问权限并按规则行事。这通常是可行的设计。当多个机构需要协作，又无法把控制权完全交给其中一家时，就会遇到问题。'
    ),
    section(
      '共享记录带来了什么变化',
      '在公有链上，独立参与者可以依据共同规则核验相同的状态变更。用户可以用密钥授权操作，多个界面可以读取操作结果。在这个虚构的门票示例中，两个应用可以显示同一名持有人。换一个应用本身不会转移门票。合约、发票方和现实中的场馆仍可能规定额外的条件。'
    ),
    section(
      '区分三个层面',
      '界面帮助用户发出请求。协议规定哪些请求和历史记录可以接受。外围组织负责托管、客服、法律权利、实物交付和维护。即使界面被称为去中心化，也要查清谁能升级合约，以及场馆是否承认这张门票。逐层追踪谁实际掌握哪些权限。'
    ),
    section(
      '独立核验的代价',
      '让网络中的多方重复执行和验证工作，会增加成本和延迟。公开记录也带来隐私问题。自托管把恢复访问的责任交给用户。规则可能难以修改，即使错误影响了很多人也是如此。因此，使用区块链是关于协作与控制权的选择，需要根据具体应用权衡。'
    ),
    section(
      '选用足以满足需求的最简单设计',
      '如果一个家庭只需要一位可信编辑者维护购物清单，普通共享文档可能就够了。如果市场上的参与方彼此独立，又希望各自核验同一份结算记录，共享基础设施就可能有帮助。先问：如果唯一的运营者修改记录、拒绝访问或消失，什么会出问题？再问：区块链消除了这种依赖，还是把它转移到了别处？'
    ),
  ],
  demo: {
    kind: 'ledger',
    title: '同一张门票，两个应用界面',
    labels: ['42 号门票', '应用 A', '应用 B', '记录运营方'],
    note: '这是虚构的门票。链上代币无法保证持有人能入场或享有法律上的所有权。',
    stages: [
      stage('开始', '公司控制数据库', '起初两个应用都依赖公司的数据库。用户看得到门票，但无法自行更改运营方的规则。', ['Alice', '读到 Alice', '读到 Alice', '公司数据库'], '单一运营方'),
      stage('授权', 'Alice 请求转让门票', 'Alice 授权把门票转给 Bob。此时请求已发出，记录还没有更新。', ['Alice', '已请求转让', '读到 Alice', '共享合约'], '等待处理'),
      stage('入账', '共享规则记录 Bob 为持有人', '网络接受这次已授权的状态变更。门票记录中的持有人变成了 Bob。', ['Bob', '可以刷新', '可以刷新', '共享合约'], '已记录'),
      stage('换应用', '第二个界面读取同一个状态', '应用 B 从同一合约读到 Bob。即使可以换用别的应用，场馆仍有权决定谁能入场。', ['Bob', '读到 Bob', '读到 Bob', '场馆仍有决定权'], '底层记录相同'),
    ],
  },
  questions: [
    translateQuestion(english.questions[0], '应用 A 消失后，应用 B 能否继续显示门票取决于什么？', '共享记录是否仍可用，以及是否还有可用的读取途径。', ['应用 A 的标志是否仍能在网上找到。', 'Alice 是否安装了任何名字带 Web3 的应用。'], '界面是否可用与底层记录是否可用，是两种不同的依赖。'),
    translateQuestion(english.questions[1], '哪种场景最值得考虑使用共享账本？', '互相独立的机构需要核验同一份结算记录。', ['一位可信编辑者需要管理私人购物清单。', '网页需要更快的按钮动画。'], '先厘清信任关系和协作问题，再与更简单的设计比较。'),
    translateQuestion(english.questions[2], '一枚代币代表一张演唱会门票。还需要确认什么？', '场馆的入场条件，以及谁有权更改门票规则。', ['无需确认，因为现实中的相关权利会自动生效。', '只要确认代币图片的颜色。'], '链上的代币记录与现实世界中的承诺属于不同层面。'),
  ],
  takeaway: 'Web3 改变了谁能核验和控制系统的某些部分。中介角色和信任关系仍需要逐项判断。',
  transfer: '选一个你熟悉的应用，找出它的界面、权威数据库和运营方权限。如果它使用区块链，这三者中哪些会真正发生变化？',
}
