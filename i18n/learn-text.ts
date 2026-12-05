import type { Locale } from '../lib/locale'

const messages = {
  'authorityDiagram.address': {
    en: "Address",
    'zh-CN': "地址",
  },
  'authorityDiagram.aliceKey': {
    en: "Alice’s key",
    'zh-CN': "Alice 的密钥",
  },
  'authorityDiagram.approval': {
    en: "Approval",
    'zh-CN': "授权",
  },
  'authorityDiagram.assumedSuccessfulInclusion': {
    en: "Assumed successful inclusion",
    'zh-CN': "假设交易成功入块",
  },
  'authorityDiagram.authorizationNotSettlement': {
    en: "Authorization is not settlement",
    'zh-CN': "授权后仍需结算",
  },
  'authorityDiagram.authorizationObtained': {
    en: "Authorization obtained",
    'zh-CN': "已取得授权",
  },
  'authorityDiagram.authorized': {
    en: "Authorized",
    'zh-CN': "已授权",
  },
  'authorityDiagram.configuredControlBoundary': {
    en: "Configured control boundary",
    'zh-CN': "已配置的控制边界",
  },
  'authorityDiagram.custodianHoldsSigningAuthority': {
    en: "Custodian holds the signing authority",
    'zh-CN': "托管方拥有签名权",
  },
  'authorityDiagram.demoRegister': {
    en: "DEMO register",
    'zh-CN': "DEMO 账本",
  },
  'authorityDiagram.executionRecorded': {
    en: "Execution recorded",
    'zh-CN': "执行记录",
  },
  'authorityDiagram.laterTransfer10Demo': {
    en: "Later transfer: 10 DEMO",
    'zh-CN': "后期转移: 10 个DEMO",
  },
  'authorityDiagram.networkVerification': {
    en: "Network verification",
    'zh-CN': "网络验证",
  },
  'authorityDiagram.noOnchainAllowance': {
    en: "No onchain allowance",
    'zh-CN': "没有链上授权额度",
  },
  'authorityDiagram.noSpendingPower': {
    en: "No spending power",
    'zh-CN': "无支出权限",
  },
  'authorityDiagram.notYetAuthorized': {
    en: "Not yet authorized",
    'zh-CN': "尚未授权",
  },
  'authorityDiagram.offchainSignature': {
    en: "Offchain signature",
    'zh-CN': "链下签名",
  },
  'authorityDiagram.requestAction': {
    en: "REQUEST AN ACTION",
    'zh-CN': "请求操作",
  },
  'authorityDiagram.requestedAuthority': {
    en: "REQUESTED AUTHORITY",
    'zh-CN': "请求的权限",
  },
  'authorityDiagram.requestIntent': {
    en: "Request / intent",
    'zh-CN': "请求 / 意图",
  },
  'authorityDiagram.selectedSite': {
    en: "Selected site",
    'zh-CN': "所选网站",
  },
  'authorityDiagram.serviceOperator': {
    en: "Service operator",
    'zh-CN': "服务运营方",
  },
  'authorityDiagram.spenderContract': {
    en: "Spender contract",
    'zh-CN': "支出方合约",
  },
  'authorityDiagram.tokenContractRecord': {
    en: "TOKEN CONTRACT RECORD",
    'zh-CN': "代币合约记录",
  },
  'authorityDiagram.tokensHaveNotMoved': {
    en: "Tokens have not moved",
    'zh-CN': "代币尚未转移",
  },
  'authorityDiagram.up100Demo': {
    en: "Up to 100 DEMO",
    'zh-CN': "最多100个DEMO",
  },
  'authorityDiagram.whoCanAuthorize': {
    en: "WHO CAN AUTHORIZE?",
    'zh-CN': "谁能授权？",
  },
  'choice-group.chooseExample': {
    en: "Choose an example",
    'zh-CN': "选择一个示例",
  },
  'course.allSimulationsFictionalNoWallet': {
    en: "All simulations are fictional. No wallet, funds, or personal information are needed.",
    'zh-CN': "所有互动均为模拟。无需钱包、资金或个人信息。",
  },
  'course.chapterLessons': {
    en: "Chapter lessons",
    'zh-CN': "本章课程",
  },
  'course.completed': {
    en: "Completed",
    'zh-CN': "已完成",
  },
  'course.courseLessonNavigation': {
    en: "Course lesson navigation",
    'zh-CN': "课程导航",
  },
  'course.courseSyllabus': {
    en: "Course syllabus",
    'zh-CN': "课程大纲",
  },
  'course.goDeeperWhenYouChoose': {
    en: "Go deeper when you choose.",
    'zh-CN': "按需深入学习",
  },
  'course.historical2018LectureCourseUseful': {
    en: "Historical 2018 lecture course. Useful for foundations; current protocol details differ.",
    'zh-CN': "2018 年的公开课程，适合打基础。协议细节以现行资料为准。",
  },
  'course.learnExplaining': {
    en: "Learn by explaining.",
    'zh-CN': "用自己的话解释",
  },
  'course.lessonUnderstandingChecks': {
    en: "Lesson understanding checks",
    'zh-CN': "本课理解题",
  },
  'course.localStorageUnavailableProgressTemporary': {
    en: "Local storage is unavailable; progress is temporary.",
    'zh-CN': "浏览器本地存储不可用，学习进度仅在本次会话中保留。",
  },
  'course.makeYourPredictionBeforeChecking': {
    en: "Make your prediction before checking the example. No submission is needed.",
    'zh-CN': "先预测结果，再对照示例。无需提交答案。",
  },
  'course.mitBlockchainMoney': {
    en: "MIT: Blockchain and Money ↗",
    'zh-CN': "MIT《区块链与货币》↗",
  },
  'course.nextLesson': {
    en: "Next lesson",
    'zh-CN': "下一课",
  },
  'course.oneConnectedCourse': {
    en: "One connected course.",
    'zh-CN': "循序渐进的课程",
  },
  'course.originalExplanationsPairedPrimaryReferences': {
    en: "Original explanations are paired with primary references and optional courses. External resources are supplementary.",
    'zh-CN': "课程提供原创讲解，并附有一手资料和选修课程，供你进一步阅读。",
  },
  'course.overview': {
    en: "← Overview",
    'zh-CN': "← 课程概览",
  },
  'course.progressSavedLocallyInBrowser': {
    en: "Progress is saved locally in this browser.",
    'zh-CN': "学习进度保存在此浏览器中。",
  },
  'course.readMechanismStepThroughExample': {
    en: "Read the mechanism, step through an example, then make a prediction. Check your reasoning and revisit the explanation when needed.",
    'zh-CN': "先理解运行机制，再跟着示例走一遍，试着预测结果。检查自己的推理，有疑问时回看解释。",
  },
  'course.reviewYourLearningPath': {
    en: "Review your learning path",
    'zh-CN': "回顾学习路径",
  },
  'course.sourcesReviewedDecember22026': {
    en: "Sources reviewed December 2, 2026. Examples simplify mechanics and use invented values. Deployment-specific rules and parameters can change.",
    'zh-CN': "资料核对于 2026 年 12 月 2 日。示例简化了运行机制，使用虚构数值。具体部署的规则和参数可能变动。",
  },
  'course.startSharedRecordsThenLearn': {
    en: "Start with shared records, then learn authority, settlement, applications, and the dependencies behind them. Every lesson is available.",
    'zh-CN': "从共享记录学起，再了解授权、结算、应用及其背后的依赖。你可以随时打开任何一课。",
  },
  'custody.aliceAuthenticatesServiceRequestsWithdrawal': {
    en: "Alice authenticates to the service and requests a withdrawal. The displayed exchange balance is a service record, separate from the custodian’s onchain accounts.",
    'zh-CN': "Alice向服务验证并要求取款。显示的汇率余额是服务记录，与管理员的连锁账户分开。",
  },
  'custody.aliceWantsTransferAssetsButton': {
    en: "Alice wants to transfer assets. A button click begins an interface workflow; it is not yet a recorded transfer.",
    'zh-CN': "Alice 想转移资产。点击按钮只是进入操作流程，账本尚未记录转账。",
  },
  'custody.assumeSuccessfulInclusionLedgerChanges': {
    en: "Assume successful inclusion. The ledger changes. Switching the interface would not, by itself, change who has authority.",
    'zh-CN': "假设成功的包含。账本变化。切换接口不会改变谁有权限。",
  },
  'custody.authorizationAloneNotSettlement': {
    en: "Authorization alone is not settlement",
    'zh-CN': "只有授权才能解决问题。",
  },
  'custody.authorizationBoundary': {
    en: "Authorization boundary",
    'zh-CN': "授权边界",
  },
  'custody.authorizedActionSubmittedApplicableNetwork': {
    en: "The authorized action is submitted. Applicable network and account rules must pass before successful execution is recorded. This illustration omits pending time and finality.",
    'zh-CN': "在成功执行记录之前，必须通过适用的网络和账户规则。这种说明忽略了等待时间和最终性。",
  },
  'custody.authorizedRequest': {
    en: "Authorized request",
    'zh-CN': "授权的请求",
  },
  'custody.balancesRemainUnchanged': {
    en: "Balances remain unchanged",
    'zh-CN': "余额保持不变",
  },
  'custody.choosesAction': {
    en: "Chooses an action",
    'zh-CN': "选择行动",
  },
  'custody.configuredAuthorizationRulesApply': {
    en: "Configured authorization rules apply",
    'zh-CN': "适用于配置的授权规则",
  },
  'custody.configuredSignersAuthorizeOperationExecution': {
    en: "The configured signers authorize the operation. Its execution must satisfy the smart account’s rules; this is a simplified path, not a particular implementation.",
    'zh-CN': "设置签署者授权操作。其执行必须符合智能账户规则；这是一个简化的路径，而不是特定的实施。",
  },
  'custody.crossAuthorizationBoundary': {
    en: "Cross the authorization boundary",
    'zh-CN': "跨越授权界限",
  },
  'custody.custodian': {
    en: "Custodian",
    'zh-CN': "托管方",
  },
  'custody.custodianControlsOnchainSigning': {
    en: "The custodian controls onchain signing",
    'zh-CN': "监管员控制了连锁签名",
  },
  'custody.hardwareDevice': {
    en: "Hardware device",
    'zh-CN': "硬件设备",
  },
  'custody.howAccessRecovered': {
    en: "How is access recovered?",
    'zh-CN': "如何恢复访问权限？",
  },
  'custody.illustrativeSuccessfulPathDifferentWallet': {
    en: "This is an illustrative successful path. Different wallet, account, and custody models can add checks or use different submission mechanisms.",
    'zh-CN': "这是一个成功的路径。不同的钱包，账户和保管模型可以添加支票或使用不同的提交机制。",
  },
  'custody.interface': {
    en: "Interface",
    'zh-CN': "界面",
  },
  'custody.interfaceConstructsRequestPresentsWhat': {
    en: "The interface constructs the request and presents what is being authorized. The interface and signer can be separate tools.",
    'zh-CN': "接口构建请求并呈现授权的内容。接口和签名器可以是单独的工具。",
  },
  'custody.interfaceSendsRequestSeparateDevice': {
    en: "The interface sends the request to a separate device. The user reviews and approves it there; the device returns a signature.",
    'zh-CN': "接口将请求发送到单独的设备上。用户在那里审查并批准它；设备返回一个签名。",
  },
  'custody.ledger': {
    en: "Ledger",
    'zh-CN': "账本",
  },
  'custody.localSigningKey': {
    en: "Local signing key",
    'zh-CN': "当地签名密钥",
  },
  'custody.noSignatureNoStateChange': {
    en: "No signature · no state change",
    'zh-CN': "没有签名 · 没有变化",
  },
  'custody.preparedRequest': {
    en: "Prepared request",
    'zh-CN': "准备的请求",
  },
  'custody.prepareOrRequestAction': {
    en: "Prepare or request the action",
    'zh-CN': "准备或要求采取行动",
  },
  'custody.preparesRequest': {
    en: "Prepares request",
    'zh-CN': "准备请求",
  },
  'custody.recordedResult': {
    en: "Recorded result",
    'zh-CN': "记录结果",
  },
  'custody.recordsExecution': {
    en: "Records execution",
    'zh-CN': "记录执行",
  },
  'custody.recordSuccessfulOutcome': {
    en: "Record the successful outcome",
    'zh-CN': "记录成功的结果",
  },
  'custody.serviceChecksWithdrawalRequestUnder': {
    en: "The service checks the withdrawal request under its policy. If approved, the custodian signs an onchain transaction with authority it controls.",
    'zh-CN': "服务根据其政策检查取款请求，如果被批准，保险人与其控制的机构签署一项连锁交易。",
  },
  'custody.serviceLogin': {
    en: "Service login",
    'zh-CN': "服务登录",
  },
  'custody.signingKeyStaysSigner': {
    en: "Signing key stays with the signer",
    'zh-CN': "签字与签字者保持关键",
  },
  'custody.softwareWalletObtainsSignatureUsing': {
    en: "The software wallet obtains a signature using the locally managed key. The private key remains secret.",
    'zh-CN': "软件钱包使用本地管理的密钥获得签名。",
  },
  'custody.startIntent': {
    en: "Start with an intent",
    'zh-CN': "开始一个意图",
  },
  'custody.submittedOperation': {
    en: "Submitted operation",
    'zh-CN': "提交的行动",
  },
  'custody.verifiesApplicableRules': {
    en: "Verifies applicable rules",
    'zh-CN': "验证适用的规则",
  },
  'custody.verifyBeforeRecording': {
    en: "Verify before recording",
    'zh-CN': "在记录前验证",
  },
  'custody.watchPath': {
    en: "Watch the {0} path",
    'zh-CN': "查看「{0}」的授权过程",
  },
  'custody.whatMustYouRely': {
    en: "What must you rely on?",
    'zh-CN': "需要依赖什么？",
  },
  'custody.whoAuthorizes': {
    en: "Who authorizes?",
    'zh-CN': "谁授权？",
  },
  'demo.aboveLiquidationThreshold': {
    en: "Above liquidation threshold",
    'zh-CN': "高于清算阈值",
  },
  'demo.calculating': {
    en: "Calculating…",
    'zh-CN': "正在计算…",
  },
  'demo.collateralValue': {
    en: "Collateral market value",
    'zh-CN': "抵押品市值",
  },
  'demo.exactTextFingerprint': {
    en: "Exact text to fingerprint",
    'zh-CN': "要计算哈希的原文",
  },
  'demo.exampleState': {
    en: "Example state",
    'zh-CN': "示例状态",
  },
  'demo.gasPrice': {
    en: "Illustrative effective gas price",
    'zh-CN': "示例有效 Gas 价格",
  },
  'demo.hashExample': {
    en: 'Send Bob 1',
    'zh-CN': '发给 Bob 1 枚代币',
  },
  'demo.hashUnavailable': {
    en: "SHA-256 is unavailable in this browser context.",
    'zh-CN': "当前浏览器环境无法计算 SHA-256。",
  },
  'demo.initialPrice10': {
    en: "Initial price 10",
    'zh-CN': "初始价格 10",
  },
  'demo.interactiveMechanism': {
    en: "Interactive mechanism",
    'zh-CN': "互动机制",
  },
  'demo.notCalculated': {
    en: "Not calculated",
    'zh-CN': "尚未计算",
  },
  'demo.notPassed': {
    en: "Not passed",
    'zh-CN': "未通过",
  },
  'demo.queuedNotExecuted': {
    en: "Queued; not executed",
    'zh-CN': "已排队，尚未执行",
  },
  'demo.quorumMajorityMet': {
    en: "Quorum + majority met",
    'zh-CN': "达到法定参与门槛且获过半赞成",
  },
  'demo.quorumOrMajorityFailed': {
    en: "Quorum or majority failed",
    'zh-CN': "参与权重或赞成权重未达门槛",
  },
  'demo.selectedSwapAmount': {
    en: "{0} X selected",
    'zh-CN': "已选 {0} X",
  },
  'demo.sha256ComputedLocallyChanges': {
    en: "SHA-256 · computed locally · changes with the exact bytes",
    'zh-CN': "SHA-256 · 在本地计算 · 输入字节变化会改变结果",
  },
  'demo.sha256Digest': {
    en: "SHA-256 digest",
    'zh-CN': "SHA-256 摘要",
  },
  'demo.swapAmount': {
    en: "Sell X into the pool",
    'zh-CN': "向资金池卖出 X",
  },
  'demo.swapPrice': {
    en: "{0} Y per X",
    'zh-CN': "每 X 兑换 {0} Y",
  },
  'demo.votePassed': {
    en: "Vote passed",
    'zh-CN': "投票通过",
  },
  'demo.voteTurnout': {
    en: "{0} / 200 turnout",
    'zh-CN': "投票权重 {0} / 200",
  },
  'demo.votingOpen': {
    en: "Voting open",
    'zh-CN': "投票进行中",
  },
  'demo.weight': {
    en: "weight",
    'zh-CN': "权重",
  },
  'demo.yesVotingWeight': {
    en: "Yes voting weight (No stays 100)",
    'zh-CN': "赞成票权重（反对票固定为 100）",
  },
  'diagram.aboveThreshold': {
    en: "Above threshold",
    'zh-CN': "高于阈值",
  },
  'diagram.claimMaterial': {
    en: "CLAIM / MATERIAL",
    'zh-CN': "声明 / 材料",
  },
  'diagram.collateral': {
    en: "Collateral",
    'zh-CN': "抵押品",
  },
  'diagram.collateralBufferFictionalThreshold': {
    en: "COLLATERAL BUFFER · FICTIONAL THRESHOLD",
    'zh-CN': "抵押缓冲 · 示例阈值",
  },
  'diagram.committedHistory': {
    en: "COMMITTED HISTORY",
    'zh-CN': "已提交的历史",
  },
  'diagram.constantProductXY100': {
    en: "CONSTANT PRODUCT · x × y = 100,000",
    'zh-CN': "恒定乘积 · x × y = 100,000",
  },
  'diagram.debtRemains': {
    en: "Debt remains",
    'zh-CN': "债务余额",
  },
  'diagram.destinationSecondRecord': {
    en: "DESTINATION / SECOND RECORD",
    'zh-CN': "目标链 / 第二份记录",
  },
  'diagram.exactRequestRecord': {
    en: "EXACT REQUEST / RECORD",
    'zh-CN': "请求或记录的具体内容",
  },
  'diagram.executionOrderChangesContext': {
    en: "EXECUTION ORDER CHANGES THE CONTEXT",
    'zh-CN': "执行顺序会改变交易条件",
  },
  'diagram.healthFactor': {
    en: "Health factor",
    'zh-CN': "健康因子",
  },
  'diagram.independentParticipantsDefinedWeight': {
    en: "INDEPENDENT PARTICIPANTS · DEFINED WEIGHT",
    'zh-CN': "独立参与者 · 按规则分配权重",
  },
  'diagram.liquidationThreshold': {
    en: "1.0 threshold",
    'zh-CN': "阈值 1.0",
  },
  'diagram.relatedRecordsDistinctAuthorities': {
    en: "RELATED RECORDS · DISTINCT AUTHORITIES",
    'zh-CN': "相互关联的记录 · 各自的控制权",
  },
  'diagram.requestChecksState': {
    en: "REQUEST → CHECKS → STATE",
    'zh-CN': "请求 → 校验 → 状态",
  },
  'diagram.separateQuantityPriceResult': {
    en: "SEPARATE QUANTITY, PRICE, AND RESULT",
    'zh-CN': "区分数量、价格和结果",
  },
  'diagram.sourceFirstRecord': {
    en: "SOURCE / FIRST RECORD",
    'zh-CN': "源链 / 第一份记录",
  },
  'diagram.traceDependencyThenFailure': {
    en: "TRACE THE DEPENDENCY, THEN THE FAILURE",
    'zh-CN': "追踪依赖及其失效后果",
  },
  'diagram.xReserve': {
    en: "X reserve",
    'zh-CN': "X 储备",
  },
  'diagram.yReserve': {
    en: "Y reserve",
    'zh-CN': "Y 储备",
  },
  'experiments.interactiveLessonExample': {
    en: "Interactive lesson example",
    'zh-CN': "互动课程示例",
  },
  'flow.animatedDiagramAllComponentsVisible': {
    en: "Animated diagram. All components are visible.",
    'zh-CN': "动画示意图，所有部分均可见。",
  },
  'flow.auto': {
    en: "Auto",
    'zh-CN': "自动",
  },
  'flow.autoplay': {
    en: "Play steps automatically",
    'zh-CN': "自动播放各步骤",
  },
  'flow.back': {
    en: "← Back",
    'zh-CN': "← 返回",
  },
  'flow.balanceUnchanged': {
    en: "2 ETH · unchanged",
    'zh-CN': "2 ETH · 未变",
  },
  'flow.broadcast': {
    en: "Broadcast",
    'zh-CN': "广播",
  },
  'flow.controlArrangement': {
    en: "Control arrangement",
    'zh-CN': "控制方式",
  },
  'flow.currentStep': {
    en: "step {0}",
    'zh-CN': "第 {0} 步",
  },
  'flow.draft': {
    en: "Draft",
    'zh-CN': "草稿",
  },
  'flow.endFlow': {
    en: "End of flow",
    'zh-CN': "演示结束",
  },
  'flow.enlargedDiagramScrollInspect': {
    en: "Enlarged diagram. Scroll to inspect.",
    'zh-CN': "示意图已放大，滚动查看各部分。",
  },
  'flow.enlargeDiagram': {
    en: "Enlarge diagram",
    'zh-CN': "放大示意图",
  },
  'flow.finalize': {
    en: "Finalize",
    'zh-CN': "最终确认",
  },
  'flow.fitWholeDiagram': {
    en: "Fit whole diagram",
    'zh-CN': "显示完整示意图",
  },
  'flow.flowStages': {
    en: "Flow stages",
    'zh-CN': "流程步骤",
  },
  'flow.include': {
    en: "Include",
    'zh-CN': "入块",
  },
  'flow.included': {
    en: "Included",
    'zh-CN': "已入块",
  },
  'flow.namedStep': {
    en: "Step {0}: {1}",
    'zh-CN': "第 {0} 步：{1}",
  },
  'flow.nextNamedStep': {
    en: "Next: {0} →",
    'zh-CN': "下一步：{0} →",
  },
  'flow.pauseAnimation': {
    en: "Pause scene animation",
    'zh-CN': "暂停动画",
  },
  'flow.pauseAutomaticSteps': {
    en: "Pause automatic steps",
    'zh-CN': "停止自动播放",
  },
  'flow.pending': {
    en: "Pending",
    'zh-CN': "待处理",
  },
  'flow.prepare': {
    en: "Prepare",
    'zh-CN': "准备",
  },
  'flow.publicLedger': {
    en: "Public ledger",
    'zh-CN': "公共账本",
  },
  'flow.publicRecord': {
    en: "Public record",
    'zh-CN': "公开记录",
  },
  'flow.readResult': {
    en: "Read result",
    'zh-CN': "读取结果",
  },
  'flow.record': {
    en: "Record",
    'zh-CN': "记录",
  },
  'flow.refreshed': {
    en: "Refreshed",
    'zh-CN': "已刷新",
  },
  'flow.replayAnimation': {
    en: "Replay this animation",
    'zh-CN': "重播本段动画",
  },
  'flow.request': {
    en: "Request",
    'zh-CN': "请求",
  },
  'flow.resumeAnimation': {
    en: "Resume scene animation",
    'zh-CN': "继续播放动画",
  },
  'flow.scenario': {
    en: "Scenario",
    'zh-CN': "情景",
  },
  'flow.sign': {
    en: "Sign",
    'zh-CN': "签名",
  },
  'flow.signed': {
    en: "Signed",
    'zh-CN': "已签名",
  },
  'flow.state': {
    en: "State",
    'zh-CN': "状态",
  },
  'flow.stepCount': {
    en: "Step {0} of {1}",
    'zh-CN': "第 {0} / {1} 步",
  },
  'flow.stop': {
    en: "Stop",
    'zh-CN': "停止",
  },
  'flow.walletView': {
    en: "Wallet view",
    'zh-CN': "钱包界面",
  },
  'keys.addressBC': {
    en: "Address A · B · C",
    'zh-CN': "地址 A · B · C",
  },
  'keys.compatibleWalletCanDeriveSeveral': {
    en: "A compatible wallet can derive several accounts from one phrase. Losing that phrase can affect all accounts derived from it. Separately imported keys may require separate backups.",
    'zh-CN': "兼容的钱包可以从一组助记词派生多个账户。遗失助记词可能影响所有由它派生的账户。另行导入的密钥可能需要单独备份。",
  },
  'keys.derivationProceedsSecretMaterialToward': {
    en: "Derivation proceeds from secret material toward a public address. Knowing an address does not let someone work backward to the signing key.",
    'zh-CN': "公开地址由秘密材料派生而来。仅凭地址无法反推出签名密钥。",
  },
  'keys.differentAddressesOneBackupOrigin': {
    en: "Different addresses, one backup origin.",
    'zh-CN': "地址各不相同，但源自同一份备份。",
  },
  'keys.eachAccountHasOwnKey': {
    en: "Each account has its own key.",
    'zh-CN': "每个账户有自己的密钥。",
  },
  'keys.keepSecret': {
    en: "Keep this secret.",
    'zh-CN': "请妥善保密。",
  },
  'keys.oneAccount': {
    en: "One account",
    'zh-CN': "单个账户",
  },
  'keys.oneSigningKey': {
    en: "One signing key",
    'zh-CN': "一个签名密钥",
  },
  'keys.publicDestinationIdentifier': {
    en: "A public destination and identifier.",
    'zh-CN': "公开的收款地址，也是账户标识。",
  },
  'keys.recoveryPhrase': {
    en: "Recovery phrase",
    'zh-CN': "助记词",
  },
  'keys.secretBackupMaterialWordsIntentionally': {
    en: "Secret backup material. Words intentionally not shown.",
    'zh-CN': "助记词是需要保密的备份。本示例省略具体词语。",
  },
  'keys.severalAccounts': {
    en: "Several accounts",
    'zh-CN': "多个账户",
  },
  'keys.signingKeyBC': {
    en: "Signing key A · B · C",
    'zh-CN': "签名密钥 A · B · C",
  },
  'keys.usedMakeSignatures': {
    en: "Used to make signatures.",
    'zh-CN': "用于生成签名。",
  },
  'networks.demoHiddenContractStillRecords': {
    en: "DEMO hidden. The contract still records {0} DEMO.",
    'zh-CN': "已隐藏 DEMO。合约仍记录 {0} DEMO。",
  },
  'networks.demoTokenBalance': {
    en: "DEMO token balance",
    'zh-CN': "DEMO 代币余额",
  },
  'networks.exampleL2': {
    en: "Example L2",
    'zh-CN': "示例二层网络",
  },
  'networks.fictionalAmountsNote': {
    en: ". Amounts are fictional. Matching addresses do not prove that assets on two networks are equivalent.",
    'zh-CN': "。金额均为虚构。同一个地址在两个网络上可以对应不同的资产。",
  },
  'networks.hideDemoInInterface': {
    en: "Hide DEMO in the interface",
    'zh-CN': "在界面中隐藏 DEMO",
  },
  'networks.nativeAccountBalanceNetwork': {
    en: "Native account balance on this network",
    'zh-CN': "该网络中的原生资产余额",
  },
  'networks.sameIllustrativeEvmAddress0xa1': {
    en: "Same illustrative EVM address: 0xA1…",
    'zh-CN': "同一个示例 EVM 地址：0xA1…",
  },
  'networks.sepoliaTestnet': {
    en: "Sepolia testnet",
    'zh-CN': "Sepolia 测试网",
  },
  'networks.showDemoInInterface': {
    en: "Show DEMO in the interface",
    'zh-CN': "在界面中显示 DEMO",
  },
  'networks.testEth': {
    en: "test ETH",
    'zh-CN': "测试 ETH",
  },
  'payment.aliceRecordedBalance': {
    en: "Alice’s recorded balance",
    'zh-CN': "Alice 的账本余额",
  },
  'payment.aliceSigner': {
    en: "Alice’s signer",
    'zh-CN': "Alice的签名",
  },
  'payment.aliceWalletAssemblesRecipientAmount': {
    en: "Alice’s wallet assembles the recipient, amount, network, nonce, and fee settings. This is still an unsigned draft.",
    'zh-CN': "Alice 的钱包填入接收方、金额、网络、nonce 和费用设置。此时仍是未签名的草稿。",
  },
  'payment.aliceWalletRefreshesViewPublic': {
    en: "Alice’s wallet refreshes its view from the public record. The displayed balance now matches that record. The app never contained the coins.",
    'zh-CN': "Alice的钱包从公开记录中刷新了它的视图。显示的平衡现在与该记录匹配。应用程序从来没有包含硬币。",
  },
  'payment.allActionsSimulatedReturnPrepare': {
    en: "All actions are simulated. Return to Prepare to try a different amount. Replaying this example does not reverse an onchain transfer.",
    'zh-CN': "所有操作均为模拟。返回「准备」步骤可尝试不同金额。重播示例不会撤销任何链上转账。",
  },
  'payment.amountAndFee': {
    en: "{0} ETH to Bob · fee {1} ETH",
    'zh-CN': "向 Bob 发送 {0} ETH · 手续费 {1} ETH",
  },
  'payment.assumeConsensusFinalizesContainingBlock': {
    en: "Assume consensus finalizes the containing block. This strengthens settlement; it does not pay Bob a second time.",
    'zh-CN': "假设共识最终完成了包含区块。这加强了结算；",
  },
  'payment.assumeValidBlockIncludesSuccessful': {
    en: "Assume a valid block includes this successful transfer. Alice pays the amount plus the fee. Bob receives only the transfer amount.",
    'zh-CN': "假设有效区块纳入了这笔成功转账。Alice 支付转账金额和手续费，Bob 只收到转账金额。",
  },
  'payment.authorizeSignature': {
    en: "Authorize with a signature",
    'zh-CN': "通过签字授权",
  },
  'payment.bobAccount': {
    en: "Bob’s account",
    'zh-CN': "Bob 的账户",
  },
  'payment.bobRecordedBalance': {
    en: "Bob’s recorded balance",
    'zh-CN': "Bob 的账本余额",
  },
  'payment.broadcastWait': {
    en: "Broadcast and wait",
    'zh-CN': "广播后等待",
  },
  'payment.checksRequest': {
    en: "Checks the request",
    'zh-CN': "检查请求",
  },
  'payment.feeGasPrice': {
    en: "Fee = gas × price",
    'zh-CN': "手续费 = Gas 用量 × 单价",
  },
  'payment.finalizedRecord': {
    en: "Finalized record",
    'zh-CN': "完成的记录",
  },
  'payment.gasUsed': {
    en: "Gas used",
    'zh-CN': "Gas 用量",
  },
  'payment.illustrativeEthereumTransferPlaybackTiming': {
    en: "Illustrative Ethereum transfer. Playback timing does not represent network timing. Replaying resets this example, not a real transaction.",
    'zh-CN': "插图的以太坊转移。播放时间并不代表网络时间。重播重置这个例子，而不是真正的交易。",
  },
  'payment.includedTransaction': {
    en: "Included transaction",
    'zh-CN': "包含的交易",
  },
  'payment.inspectBalancesGasCalculation': {
    en: "Inspect the balances and gas calculation",
    'zh-CN': "查看余额与 Gas 费用计算",
  },
  'payment.keyStaysPrivate': {
    en: "Key stays private",
    'zh-CN': "钥匙保持私密",
  },
  'payment.nonce': {
    en: "Nonce",
    'zh-CN': "账户序号（nonce）",
  },
  'payment.pendingTransaction': {
    en: "Pending transaction",
    'zh-CN': "待定交易",
  },
  'payment.prepareRequest': {
    en: "Prepare the request",
    'zh-CN': "准备请求",
  },
  'payment.preparesRequest': {
    en: "Prepares the request",
    'zh-CN': "准备申请",
  },
  'payment.reachFinality': {
    en: "Reach finality",
    'zh-CN': "实现最终性",
  },
  'payment.readUpdatedRecord': {
    en: "Read the updated record",
    'zh-CN': "阅读更新的记录",
  },
  'payment.recordStateChange': {
    en: "Record the state change",
    'zh-CN': "记录状态变化",
  },
  'payment.requestNeedsEthButAlice': {
    en: "This request needs {0} ETH, but Alice has 2 ETH. Reduce the amount before signing. No balance changed.",
    'zh-CN': "这笔交易需要 {0} ETH，Alice 只有 2 ETH。请减少转账金额再签名。余额未变。",
  },
  'payment.sameBalancesStrongerSettlementGuarantee': {
    en: "Same balances · stronger settlement guarantee",
    'zh-CN': "同样的余额 ·更强的结算保障",
  },
  'payment.sendAmountEth': {
    en: "Send amount (ETH)",
    'zh-CN': "发送金额（ETH）",
  },
  'payment.signatureAttachedPrivateKeyStays': {
    en: "Signature attached · private key stays with Alice",
    'zh-CN': "签名附加 · 隐私钥匙留在Alice",
  },
  'payment.signedRequest': {
    en: "Signed request",
    'zh-CN': "签署的请求",
  },
  'payment.signedRequestReachesNodeCan': {
    en: "The signed request reaches a node and can spread through the network. Pending does not guarantee inclusion; both account balances are still unchanged.",
    'zh-CN': "签署的请求到达一个节点，可以通过网络传播。待定不保证收录；两个账户余额仍然没有变化。",
  },
  'payment.signerAuthorizesTheseTransactionDetails': {
    en: "The signer authorizes these transaction details. Only the signed request can leave the signing boundary. The private key does not travel with it.",
    'zh-CN': "签署者授权这些交易细节。只有签署的请求才能离开签署边界。私钥不会随之行驶。",
  },
  'payment.totalAlicePays': {
    en: "Total Alice pays",
    'zh-CN': "Alice 支付总额",
  },
  'payment.traceRequestThenRecordedResult': {
    en: "Trace the request, then the recorded result",
    'zh-CN': "追踪请求，然后记录结果",
  },
  'payment.transferRecorded': {
    en: "Transfer recorded",
    'zh-CN': "记录的转移",
  },
  'payment.unsignedRequest': {
    en: "Unsigned request",
    'zh-CN': "未签署的请求",
  },
  'payment.updatedWalletView': {
    en: "Updated wallet view",
    'zh-CN': "更新的钱包视图",
  },
  'permission.addressCanRevealBalancesActivity': {
    en: "The address can reveal balances and activity. The site still needs a separate authorization to spend tokens.",
    'zh-CN': "网站仍然需要单独的授权来使用代币。",
  },
  'permission.alice100DemoAllowance100': {
    en: "Alice 100 DEMO · allowance 100",
    'zh-CN': "阿里斯 100 DEMO ·授权额度",
  },
  'permission.alice90DemoAllowance90': {
    en: "Alice 90 DEMO · allowance 90",
    'zh-CN': "Alice 90 DEMO ·授权额度",
  },
  'permission.aliceAboutAuthorizeTokenContract': {
    en: "Alice is about to authorize a token-contract update. The approval is not itself a swap or payment.",
    'zh-CN': "Alice即将批准一个代币合约更新。",
  },
  'permission.aliceTokens': {
    en: "Alice’s tokens:",
    'zh-CN': "Alice 的代币：",
  },
  'permission.allowance0Alice100Demo': {
    en: "Allowance 0 · Alice 100 DEMO",
    'zh-CN': "授权额度0 · Alice100 DEMO",
  },
  'permission.approvalAuthorize': {
    en: "Approval to authorize",
    'zh-CN': "批准授权",
  },
  'permission.approvalNowSpendingLater': {
    en: "Approval now, spending later",
    'zh-CN': "现在获得批准，后面支付",
  },
  'permission.approvalRequest': {
    en: "Approval request",
    'zh-CN': "批准申请",
  },
  'permission.approve': {
    en: "Approve",
    'zh-CN': "授权",
  },
  'permission.approveOnlyScope': {
    en: "Approve only this scope",
    'zh-CN': "仅批准这一范围",
  },
  'permission.assumeApprovalTransactionSignedSuccessfully': {
    en: "Assume the approval transaction is signed and successfully included. The token contract records 100 DEMO of allowance. Alice still has all 100 DEMO.",
    'zh-CN': "假设批准交易已签署，并成功完成。代币合约记录了100个DEMO的权限。",
  },
  'permission.assumeTokenContractAcceptsValid': {
    en: "Assume the token contract accepts the valid permit before expiry. It records the allowance and consumes the permit nonce. No tokens have moved.",
    'zh-CN': "假设代币合约在到期之前接受有效许可证。它记录了许可证并消耗了许可证。没有代币移动。",
  },
  'permission.authenticatedSession': {
    en: "Authenticated session",
    'zh-CN': "验证会议",
  },
  'permission.authorizesPermission': {
    en: "Authorizes permission",
    'zh-CN': "授权许可",
  },
  'permission.connect': {
    en: "Connect",
    'zh-CN': "连接",
  },
  'permission.connectedAddress': {
    en: "Connected address",
    'zh-CN': "连接地址",
  },
  'permission.consumedPermitCannotBeReplayed': {
    en: "Consumed permit cannot be replayed",
    'zh-CN': "消耗许可不能重复使用",
  },
  'permission.consumedPermitNoncePreventsReplay': {
    en: "Consumed permit; its nonce prevents replay",
    'zh-CN': "许可已使用，nonce 可防止重放",
  },
  'permission.details': {
    en: "Details",
    'zh-CN': "详情",
  },
  'permission.eachRequestStartsIndependentExample': {
    en: "Each request starts an independent example with 100 DEMO and no allowance. This simplified token reduces a finite allowance after spending.",
    'zh-CN': "每个请求都是独立示例，初始余额为 100 DEMO，授权额度为零。示例代币在支出后会扣减有限额度。",
  },
  'permission.fictionalSite': {
    en: "Fictional site",
    'zh-CN': "虚构的网站",
  },
  'permission.fictionalTokenSpenderStageChanges': {
    en: "Fictional token and spender. Stage changes restart or advance this independent simulation; they never reverse a real approval or transfer.",
    'zh-CN': "阶段变化重新启动或推进这个独立的模拟；它们永远不会逆转真正的批准或转移。",
  },
  'permission.fullAllowance': {
    en: "100 DEMO allowance · Alice 100 DEMO",
    'zh-CN': "100个DEMO授权额度 ·阿里斯 100个DEMO",
  },
  'permission.gasFreeSignatureCanBecome': {
    en: "A gas-free signature can become onchain authority",
    'zh-CN': "无Gas签名可以成为连锁权限",
  },
  'permission.inspectApproval': {
    en: "Inspect the approval",
    'zh-CN': "检查批准",
  },
  'permission.inspectPermit': {
    en: "Inspect the permit",
    'zh-CN': "检查许可证",
  },
  'permission.learnsPublicAddress': {
    en: "Learns public address",
    'zh-CN': "学习公共演讲",
  },
  'permission.loginMessageOnly': {
    en: "Login message only",
    'zh-CN': "仅有登录消息签名",
  },
  'permission.loginSignature': {
    en: "Login signature",
    'zh-CN': "登录签名",
  },
  'permission.noneInExample': {
    en: "None in this example",
    'zh-CN': "本示例中没有",
  },
  'permission.noOnchainChangeYet': {
    en: "No onchain change yet",
    'zh-CN': "连锁还没有变化",
  },
  'permission.noRecordedPermissionYet': {
    en: "No recorded permission yet",
    'zh-CN': "目前没有记录的许可",
  },
  'permission.noSignatureYetNoAllowance': {
    en: "No signature yet · no allowance",
    'zh-CN': "目前没有签名 · 没有授权额度",
  },
  'permission.noTokensMoveInPath': {
    en: "No tokens move in this path. Request content determines authority; a familiar-looking button is not enough.",
    'zh-CN': "这条流程中没有转移代币。权限由请求的具体内容决定，查看时要核对实际字段。",
  },
  'permission.obtainsSignature': {
    en: "Obtains signature",
    'zh-CN': "获得签名",
  },
  'permission.onchainAllowance': {
    en: "Onchain allowance:",
    'zh-CN': "链上授权额度：",
  },
  'permission.onchainTokenAllowanceRemains0': {
    en: "Onchain token allowance remains 0",
    'zh-CN': "链上代币权限仍然为0",
  },
  'permission.origin': {
    en: "Origin",
    'zh-CN': "来源",
  },
  'permission.permissionBeSigned': {
    en: "Permission to be signed",
    'zh-CN': "签署许可证",
  },
  'permission.permissionRecorded': {
    en: "Permission recorded",
    'zh-CN': "记录的许可",
  },
  'permission.permitAcceptedOnchainNonceConsumed': {
    en: "Permit accepted onchain. The nonce is consumed, the allowance is 100 DEMO, and no tokens have moved yet.",
    'zh-CN': "链上已接受许可，nonce 已使用，授权额度为 100 DEMO。代币尚未转移。",
  },
  'permission.permitAllowsLaterOnchainAllowance': {
    en: "A permit allows a later onchain allowance update. A signature without an immediate fee can still grant valuable authority.",
    'zh-CN': "一项许可证允许后续在链上更新授权额度。没有立即收费的签名仍然可以授予宝贵的权限。",
  },
  'permission.permitAuthorizingUp100Demo': {
    en: "Permit authorizing up to 100 DEMO",
    'zh-CN': "最多可支出 100 DEMO 的许可",
  },
  'permission.permitRequest': {
    en: "Permit request",
    'zh-CN': "申请许可证",
  },
  'permission.readRequest': {
    en: "Read the request",
    'zh-CN': "阅读请求",
  },
  'permission.readTokenSpenderAmountDomain': {
    en: "Read the token, spender, amount, domain, and expiry. This example grants up to 100 DEMO; it is not a sign-in request.",
    'zh-CN': "阅读代币，花费者，金额，域名和过期。这种例子可以提供多达100个DEMO；它不是登录请求。",
  },
  'permission.readTokenSpenderNotOnly': {
    en: "Read the token and the spender, not only the website name. The requested allowance is 100 DEMO.",
    'zh-CN': "阅读代币和投资者，而不仅仅是网站名称。",
  },
  'permission.readWhatSiteRequesting': {
    en: "Read what the site is requesting.",
    'zh-CN': "查看网站请求的内容。",
  },
  'permission.recordAllowance': {
    en: "Record the allowance",
    'zh-CN': "记录授权额度",
  },
  'permission.requestedAction': {
    en: "Requested action",
    'zh-CN': "请求的操作",
  },
  'permission.requestSimulated': {
    en: "Request simulated",
    'zh-CN': "请求已模拟",
  },
  'permission.reviewAuthorization': {
    en: "Review the authorization",
    'zh-CN': "审查授权",
  },
  'permission.reviewsRequest': {
    en: "Reviews the request",
    'zh-CN': "审查请求",
  },
  'permission.reviewsScope': {
    en: "Reviews the scope",
    'zh-CN': "审查范围",
  },
  'permission.reviewWhatItAuthorizes': {
    en: "Review what it authorizes",
    'zh-CN': "审查它允许的内容",
  },
  'permission.scope': {
    en: "Scope",
    'zh-CN': "权限范围",
  },
  'permission.shareAddress': {
    en: "Share an address",
    'zh-CN': "分享一个地址",
  },
  'permission.sharesSelectedAddress': {
    en: "Shares selected address",
    'zh-CN': "股票所选择的地址",
  },
  'permission.signatureHeldSite': {
    en: "Signature held by site:",
    'zh-CN': "网站持有的签名：",
  },
  'permission.signAwayChain': {
    en: "Sign away from the chain",
    'zh-CN': "离开链路",
  },
  'permission.signedPermit': {
    en: "Signed permit",
    'zh-CN': "签署的许可证",
  },
  'permission.signer': {
    en: "Signer",
    'zh-CN': "签名者",
  },
  'permission.signerCreatesPermitSignatureCurrent': {
    en: "The signer creates a permit signature. The current onchain allowance is still zero. Another party can submit this valid permit.",
    'zh-CN': "签署者创建了许可证签名。目前的连锁许可证仍然为零。另一个方可以提交有效的许可证。",
  },
  'permission.signerCreatesSignatureParticularLogin': {
    en: "The signer creates a signature for this particular login request. Do not generalize this to other signed messages.",
    'zh-CN': "签署者为此特定的登录请求创建了签名。不要将此定义为其他签署的消息。",
  },
  'permission.signParticularLoginMessage': {
    en: "Sign this particular login message",
    'zh-CN': "签字这个特定的登录信息",
  },
  'permission.siteAsksSignatureDisplayedLogin': {
    en: "The site asks for a signature on the displayed login message, including its domain and nonce.",
    'zh-CN': "网站要求在显示的登录消息上签字，包括其域名和名字。",
  },
  'permission.siteAsksWhichPublicAddress': {
    en: "The site asks which public address to connect. It has not requested a token allowance.",
    'zh-CN': "网站问哪个公共地址连接。它没有要求代币。",
  },
  'permission.siteCanReadPublicActivity': {
    en: "The site can read public activity",
    'zh-CN': "网站可以阅读公共活动",
  },
  'permission.siteChecksSignatureLoginExample': {
    en: "The site checks the signature for this login. This example does not grant token-spending permission.",
    'zh-CN': "网站检查登录的签名。这个例子不允许使用代币。",
  },
  'permission.siteVerifiesLogin': {
    en: "The site verifies the login",
    'zh-CN': "网站验证登录",
  },
  'permission.spender': {
    en: "Spender",
    'zh-CN': "支出方",
  },
  'permission.spenderLaterTransfers10Demo': {
    en: "The spender later transfers 10 DEMO. This is a separate action using the allowance, not a new approval from Alice.",
    'zh-CN': "这是一个单独的行动，使用授权额度，而不是Alice的新批准。",
  },
  'permission.spenderTransferred10DemoAlice': {
    en: "The spender transferred 10 DEMO. Alice has 90 left.",
    'zh-CN': "支出方转走了 10 DEMO。Alice 剩余 90 DEMO。",
  },
  'permission.spenderTransfers10DemoUnder': {
    en: "The spender transfers 10 DEMO under the recorded permission. In this finite-allowance model, 90 DEMO and 90 allowance remain.",
    'zh-CN': "投资者根据注册许可转移10个DEMO. 在这个有限授权额度模式中，仍然有90个DEMO和90个授权额度。",
  },
  'permission.spendUnderPermission': {
    en: "Spend under that permission",
    'zh-CN': "在此许可下花费",
  },
  'permission.storesAllowance': {
    en: "Stores allowance",
    'zh-CN': "存储额",
  },
  'permission.submitPermit': {
    en: "Submit the permit",
    'zh-CN': "提交许可证",
  },
  'permission.submitPermitThenSpend10': {
    en: "Submit permit, then spend 10 DEMO",
    'zh-CN': "提交许可，再支出 10 DEMO",
  },
  'permission.tokenContract': {
    en: "Token contract",
    'zh-CN': "代币合约",
  },
  'permission.tokenRecords': {
    en: "Token records",
    'zh-CN': "标记记录",
  },
  'permission.transferComplete': {
    en: "10 DEMO transferred",
    'zh-CN': "已转移 10 DEMO",
  },
  'permission.useAllowance': {
    en: "Use the allowance",
    'zh-CN': "使用授权额度",
  },
  'permission.useAllowanceSpend10Demo': {
    en: "Use allowance: spend 10 DEMO",
    'zh-CN': "使用授权额度，支出 10 DEMO",
  },
  'permission.usesPermission': {
    en: "Uses permission",
    'zh-CN': "使用权限",
  },
  'permission.verifiesLoginProof': {
    en: "Verifies login proof",
    'zh-CN': "验证登录证明",
  },
  'permission.wallet': {
    en: "Wallet",
    'zh-CN': "钱包",
  },
  'permission.walletSharesSelectedAddressSite': {
    en: "The wallet shares the selected address with the site. No spending authority is created by this basic connection.",
    'zh-CN': "钱包与网站共享选定的地址。",
  },
  'permission.watchWhatConnectingShares': {
    en: "Watch what connecting shares",
    'zh-CN': "看哪些连接股票",
  },
  'permission.watchWhatLoginSignatureProves': {
    en: "Watch what this login signature proves",
    'zh-CN': "看看这个登录签名证明了什么",
  },
  'permission.whatCanActuallyChange': {
    en: "What can this actually change?",
    'zh-CN': "这个操作能改变什么？",
  },
  'permission.zeroAllowance': {
    en: "100 DEMO · allowance 0 DEMO",
    'zh-CN': "100个DEMO ·授权额度 0个DEMO",
  },
  'recovery.accessMethodUnavailable': {
    en: "Access method unavailable",
    'zh-CN': "访问方法不可",
  },
  'recovery.addressShared': {
    en: "Address shared",
    'zh-CN': "分享地址",
  },
  'recovery.aliceControlsAccount': {
    en: "Alice controls the account",
    'zh-CN': "Alice控制了账户。",
  },
  'recovery.aliceStarts2EthIn': {
    en: "Alice starts with 2 ETH in a simple self-custody account. The interface, recovery material, signing authority, and asset record are separate.",
    'zh-CN': "简单的自保账户中的2ETH. 接口，恢复材料，签约权限和资产记录是单独的。",
  },
  'recovery.appDeleted': {
    en: "App deleted",
    'zh-CN': "删除应用程序",
  },
  'recovery.backupLost': {
    en: "Backup lost",
    'zh-CN': "备份丢失",
  },
  'recovery.beginAccount': {
    en: "Begin with the account",
    'zh-CN': "开始讲述",
  },
  'recovery.canAliceAct': {
    en: "Can Alice act?",
    'zh-CN': "Alice 还能发起操作吗？",
  },
  'recovery.changedAssumption': {
    en: "Changed assumption",
    'zh-CN': "改变了假设",
  },
  'recovery.checkAssetRecord': {
    en: "Check the asset record",
    'zh-CN': "检查资产记录",
  },
  'recovery.controlAfterEvent': {
    en: "Control after the event",
    'zh-CN': "事件后的控制",
  },
  'recovery.deviceBackupLost': {
    en: "Device and backup lost",
    'zh-CN': "设备和备份丢失",
  },
  'recovery.deviceUsedSigning': {
    en: "Device used for signing",
    'zh-CN': "用于签字的设备",
  },
  'recovery.eachRecoveryScenarioStartsIndependently': {
    en: "Each recovery scenario starts independently. The exposure scenario stops before any attacker transfer; an unchanged balance does not mean the account is safe.",
    'zh-CN': "每个恢复情景都是独立的。暴露情景在任何攻击者转移之前停止；保持平衡并不意味着账户安全。",
  },
  'recovery.eventAloneDoesNotTransfer': {
    en: "This event alone does not transfer or erase ETH. The record can remain visible even when access is lost or authority is compromised.",
    'zh-CN': "仅此事件不会转移或删除ETH.即使访问丢失或权限受到损害，记录也可以保持可见。",
  },
  'recovery.followFailureThenRecoveryBoundary': {
    en: "Follow the failure, then the recovery boundary",
    'zh-CN': "接下来是失败，然后是恢复界限。",
  },
  'recovery.hardwareDeviceLost': {
    en: "Hardware device lost",
    'zh-CN': "丢失的硬件设备",
  },
  'recovery.identifyAvailablePath': {
    en: "Identify the available path",
    'zh-CN': "确定可用的路径",
  },
  'recovery.networkRecord': {
    en: "Network record",
    'zh-CN': "网络记录",
  },
  'recovery.oneAccessMethod': {
    en: "One access method",
    'zh-CN': "一种访问方法",
  },
  'recovery.originalBalanceRecorded': {
    en: "2 ETH remains recorded",
    'zh-CN': "2 ETH 仍被记录",
  },
  'recovery.phraseExposed': {
    en: "Phrase exposed",
    'zh-CN': "暴露的短语",
  },
  'recovery.recoveryBackup': {
    en: "Recovery backup",
    'zh-CN': "恢复备份",
  },
  'recovery.recoveryMaterial': {
    en: "Recovery material",
    'zh-CN': "恢复材料",
  },
  'recovery.recoveryScenarios': {
    en: "Recovery scenarios",
    'zh-CN': "恢复情景",
  },
  'recovery.securityConsequence': {
    en: "Security consequence",
    'zh-CN': "安全影响",
  },
  'recovery.signingAuthority': {
    en: "Signing authority",
    'zh-CN': "签名权",
  },
  'recovery.startingPoint': {
    en: "Starting point",
    'zh-CN': "起点",
  },
  'recovery.traceSigningAuthority': {
    en: "Trace the signing authority",
    'zh-CN': "追踪签名权限",
  },
  'recovery.walletInterface': {
    en: "Wallet interface",
    'zh-CN': "钱包接口",
  },
  'recovery.whoCanAct': {
    en: "Who can act?",
    'zh-CN': "谁能演出？",
  },
  'shared.accountRules': {
    en: "Account rules",
    'zh-CN': "账户规则",
  },
  'shared.aliceTokens': {
    en: "Alice’s tokens",
    'zh-CN': "Alice 的代币",
  },
  'shared.aliceWallet': {
    en: "Alice’s wallet",
    'zh-CN': "Alice的钱包",
  },
  'shared.allowance': {
    en: "Allowance",
    'zh-CN': "授权额度",
  },
  'shared.allowanceRecorded': {
    en: "Allowance recorded",
    'zh-CN': "授权额度已记录",
  },
  'shared.backupUnavailable': {
    en: "Backup unavailable",
    'zh-CN': "备份不可用",
  },
  'shared.balancesUnchanged': {
    en: "Balances unchanged",
    'zh-CN': "不变的余额",
  },
  'shared.eligibleLiquidation': {
    en: "Eligible for liquidation",
    'zh-CN': "达到清算条件",
  },
  'shared.finalized': {
    en: "Finalized",
    'zh-CN': "已最终确认",
  },
  'shared.hardwareSigner': {
    en: "Hardware signer",
    'zh-CN': "硬件签名器",
  },
  'shared.network': {
    en: "Network",
    'zh-CN': "网络",
  },
  'shared.permit': {
    en: "Permit",
    'zh-CN': "签名许可",
  },
  'shared.publicAddress': {
    en: "Public address",
    'zh-CN': "公开地址",
  },
  'shared.secretExposed': {
    en: "Secret exposed",
    'zh-CN': "秘密已泄露",
  },
  'shared.sharedLedger': {
    en: "Shared ledger",
    'zh-CN': "共享账本",
  },
  'shared.signIn': {
    en: "Sign in",
    'zh-CN': "登录",
  },
  'wallet.allBalancesAccountsActionsSimulated': {
    en: "All balances, accounts, and actions are simulated. Section visits reset when you leave this lesson. Course completion is saved in this browser.",
    'zh-CN': "余额、账户与操作均为模拟。离开本课会重置小节阅读记录，课程完成状态会保存在浏览器中。",
  },
  'wallet.courseOverview': {
    en: "Course overview",
    'zh-CN': "课程概览",
  },
  'wallet.inLesson': {
    en: "In this lesson",
    'zh-CN': "本课小节",
  },
  'wallet.lessonComplete': {
    en: "Lesson complete",
    'zh-CN': "课程已完成",
  },
  'wallet.lessonNavigation': {
    en: "Lesson navigation",
    'zh-CN': "小节导航",
  },
  'wallet.lessonSections': {
    en: "Lesson sections",
    'zh-CN': "课程小节",
  },
  'wallet.nextSection': {
    en: "Next section →",
    'zh-CN': "下一节 →",
  },
  'wallet.oneCompleteTopicEightConnected': {
    en: "One complete topic. Eight connected sections.",
    'zh-CN': "围绕同一主题展开的八个小节。",
  },
  'wallet.opened': {
    en: "Opened",
    'zh-CN': "已打开",
  },
  'wallet.previousSection': {
    en: "← Previous section",
    'zh-CN': "← 上一节",
  },
  'wallet.quizLength': {
    en: "5 understanding checks at the end",
    'zh-CN': "最后有 5 道理解题",
  },
  'wallet.sectionPosition': {
    en: "Section {0} of 8",
    'zh-CN': "第 {0} / 8 节",
  },
  'wallet.sectionsOpened': {
    en: "Sections opened",
    'zh-CN': "已打开的小节数",
  },
  'wallet.sectionsOpenedCount': {
    en: "{0} of 8 sections opened",
    'zh-CN': "已打开 {0} / 8 节",
  },
  'wallet.walletsKeysControl': {
    en: "Wallets, keys & control",
    'zh-CN': "钱包、密钥与控制权",
  },
  'walletDiagram.aliceReadOnly': {
    en: "Alice · read only",
    'zh-CN': "Alice · 只读",
  },
  'walletDiagram.aliceSPrivateTools': {
    en: "ALICE’S PRIVATE TOOLS",
    'zh-CN': "Alice 的私有工具",
  },
  'walletDiagram.authorityCompromised': {
    en: "Authority compromised",
    'zh-CN': "签名权已遭泄露",
  },
  'walletDiagram.backupRetained': {
    en: "Backup retained",
    'zh-CN': "备份仍在",
  },
  'walletDiagram.balancesAfterExecution': {
    en: "Balances after execution",
    'zh-CN': "执行后的余额",
  },
  'walletDiagram.keyNeverLeavesHere': {
    en: "Key never leaves here",
    'zh-CN': "密钥留在本地",
  },
  'walletDiagram.notRefreshedYet': {
    en: "Not refreshed yet",
    'zh-CN': "尚未刷新",
  },
  'walletDiagram.privateSigner': {
    en: "Private signer",
    'zh-CN': "私有签名器",
  },
  'walletDiagram.publicNetworkRecord': {
    en: "PUBLIC NETWORK RECORD",
    'zh-CN': "网络公开记录",
  },
  'walletDiagram.recoverBackup': {
    en: "Recover from backup",
    'zh-CN': "从备份恢复",
  },
  'walletDiagram.relayVerify': {
    en: "Relay & verify",
    'zh-CN': "转发与验证",
  },
  'walletDiagram.signingUnavailable': {
    en: "Signing unavailable",
    'zh-CN': "无法签名",
  },
  'walletDiagram.viewLedger': {
    en: "A view of the ledger",
    'zh-CN': "账本的界面视图",
  },
  'walletDiagram.walletApp': {
    en: "Wallet app",
    'zh-CN': "钱包应用",
  },
  'walletModel.exploreRoles': {
    en: "Explore the roles",
    'zh-CN': "查看各部分的作用",
  },
  'walletModel.interfaceSigningAuthorityPublicRecord': {
    en: "Interface, signing authority, and public record",
    'zh-CN': "钱包界面、签名权限与公开记录",
  },
} satisfies Record<string, Record<Locale, string>>

export type LearnMessageId = keyof typeof messages

export type LearnText = (
  id: LearnMessageId,
  ...values: (string | number)[]
) => string

const translators = {
  en: translator('en'),
  'zh-CN': translator('zh-CN'),
} satisfies Record<Locale, LearnText>

function translator(locale: Locale): LearnText {
  return (id, ...values) =>
    messages[id][locale].replace(/\{(\d+)\}/g, (placeholder, index: string) =>
      String(values[Number(index)] ?? placeholder)
    )
}

export function learnText(locale: Locale): LearnText {
  return translators[locale]
}
