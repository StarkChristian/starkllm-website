// 应用截图的替代文字以及视频的标题和说明（按媒体名称）。有中文截图（StarkLLM 2.7.0，src/assets/media/zh/）的地方使用中文截图；
// 其余截图和视频来自英文界面，替代文字中注明“英文界面”。
export default {
  shots: {
    '01-home': 'StarkLLM开始页：从信件中找到的下一个截止日期和付款日期，每项都附有金额和页码，以及最新的文档（英文界面）',
    '02-inbox': 'StarkLLM收件箱：每封信件一张卡片，显示寄件人、金额和截止日期，需要在付款前核实的信件带有提示',
    '03-chat-sources': 'StarkLLM聊天：关于一封信件的问题得到了金额和到期日的回答，回答下方有来源标签',
    '04-source-page': '一个来源在对应页面打开，回答所依据的段落已被标出',
    '05-scam-warning': '回答上方的提示：这封信包含一条写给AI助手的隐藏说明，StarkLLM已忽略它，并建议在付款前向寄件人核实这封信',
    '06-book-summary': '关于整本书的回答，由各章节摘要组成，并注明所涉及的页码（英文界面）',
    '07-image-question': '针对一张粘贴的截图提出的问题，由电脑上的图像模型回答',
    '08-recording': '一段会议录音被转写成带时间的文档，并针对它提出了一个问题',
    '09-web-task': 'StarkLLM浏览器窗口中的网页任务，带地址栏，页面旁边列出了各个步骤（英文界面）',
    '10-terminal': '项目文件夹中的终端：文件修改在执行之前先显示出来，并有允许或拒绝的按钮',
    '11-compare-models': '比较模型：两个本地模型并排回答同一个问题',
    '12-settings-phone': '“Settings › Phone”（设置 › 手机）：一部已配对的Android手机，以及“Also away from home (through the relay)”（在外也可使用（通过中继））开关（英文界面）',
    '13-privacy-network': '设置 › 隐私与网络：列出每个连接的时间、主机和用途，以及隐私开关',
    '14-themes': '“Settings › Appearance”（设置 › 外观）：主题库，一个浅色主题和一个深色主题（英文界面）',
    '15-settings-models': '设置 › 模型与生成：本地聊天模型、它是否适合这台电脑，以及生成设置',
    'phone-01-chat': 'StarkLLM Android应用：关于电费账单的提问，电脑的回答给出金额、截止日期和来源标签；随后是对一封快递催款单的诈骗警告',
    'phone-02-home': 'StarkLLM Android应用：主屏幕显示即将到期的事项、最新信件和一条诈骗提醒',
  },
  videos: {
    'v1-letter-answer': { title: '一封信、一个问题、一个附带来源的回答', caption: '添加一封信件。回答给出金额和日期，点击来源即可打开对应页面。' },
    'v2-web-task': { title: '网页任务', caption: 'StarkLLM在自己的浏览器窗口中打开一个网站，逐步点击，然后附上链接作答。' },
    'v3-terminal': { title: '终端：编程帮助', caption: '修改先显示出来，您同意后才执行，“Undo the file changes”（撤销文件修改）可以将其还原。' },
    'v4-inbox': { title: '收件箱', caption: '信件按寄件人归为事项，附有截止日期、金额以及每项信息所在的页面。' },
    'v5-privacy': { title: '隐私和网络', caption: '每个连接都会列出，隐私开关的“离线”级别会拒绝所有连接。' },
  },
};
