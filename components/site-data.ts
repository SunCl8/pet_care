export const navLinks = [
  { href: "#services", label: "服务" },
  { href: "#pricing", label: "价格" },
  { href: "#testimonials", label: "评价" },
  { href: "#process", label: "流程" },
  { href: "#contact", label: "预约" },
] as const;

export const stats = [
  { value: "20min", label: "到店基础评估" },
  { value: "1v1", label: "专属洗护记录" },
  { value: "7天", label: "皮毛护理建议" },
] as const;

export const services = [
  {
    icon: "浴",
    title: "基础洗护",
    description: "深层清洁、吹干梳毛、足底清理、眼周整理，适合日常维护。",
  },
  {
    icon: "剪",
    title: "精修造型",
    description: "按脸型、品种和活动习惯修剪，让造型好看也舒服。",
  },
  {
    icon: "猫",
    title: "猫咪安抚洗护",
    description: "低噪、短流程、分段处理，尽量减少猫咪到店应激。",
  },
  {
    icon: "护",
    title: "草本护肤",
    description: "针对干燥、皮屑和敏感肌，使用更温和的护理方案。",
  },
] as const;

export const pricingRows = [
  {
    title: "小型犬基础洗护",
    detail: "约 3kg - 10kg，含基础细节清理",
    price: "¥128 起",
  },
  {
    title: "中大型犬基础洗护",
    detail: "按体型和毛量分级报价",
    price: "¥188 起",
  },
  {
    title: "全身精修造型",
    detail: "含沟通造型、局部修整和离店反馈",
    price: "¥238 起",
  },
  {
    title: "猫咪安抚洗护",
    detail: "低噪吹干，适合短毛和长毛猫",
    price: "¥168 起",
  },
] as const;

export const testimonials = [
  {
    name: "周女士",
    pet: "比熊 Lucky",
    rating: "★★★★★",
    quote:
      "以前洗完总是炸毛，这次回家还能保持蓬松弧度。美容师会先问皮肤状况，连耳朵和足底都整理得很细。",
    tag: "造型精修",
  },
  {
    name: "林先生",
    pet: "英短 Mochi",
    rating: "★★★★★",
    quote:
      "我家猫很怕吹风，店里分段安抚，整个过程比预想安静很多。接回来的时候毛很顺，也没有香精味。",
    tag: "猫咪安抚洗护",
  },
  {
    name: "陈女士",
    pet: "金毛 奶盖",
    rating: "★★★★★",
    quote:
      "大狗洗护最怕赶时间，这里会拍照记录打结位置，还告诉我怎么在家梳后腿和尾巴，服务很踏实。",
    tag: "大型犬洗护",
  },
  {
    name: "许先生",
    pet: "柯基 豆包",
    rating: "★★★★★",
    quote:
      "预约准时，到店先评估再报价，没有临时加项。洗完脚底干净，指甲长度也刚好，狗子走路舒服很多。",
    tag: "基础护理",
  },
  {
    name: "王女士",
    pet: "布偶 Luna",
    rating: "★★★★★",
    quote:
      "长毛猫打结处理得很耐心，没有一刀剪秃。回访还提醒我换季梳毛频率，感觉是真的懂猫。",
    tag: "长毛护理",
  },
  {
    name: "赵女士",
    pet: "泰迪 Momo",
    rating: "★★★★★",
    quote:
      "造型沟通很细，会结合脸型和活动习惯修剪。拍照特别上镜，家里人都说这次像换了个小明星。",
    tag: "萌宠造型",
  },
] as const;

export const processSteps = [
  { title: "到店检查", description: "确认皮肤、毛发、耳道和指甲状态。" },
  { title: "温和清洁", description: "按毛发和皮肤情况选择洗护方式。" },
  { title: "细节整理", description: "足底、眼周、耳道和局部毛发修整。" },
  { title: "离店反馈", description: "说明本次状态，给出下次护理建议。" },
] as const;

export const contactItems = [
  { label: "联系电话", value: "400-123-7788" },
  { label: "微信预约", value: "pawspa-88" },
  { label: "门店地址", value: "上海市静安区示例路 88 号" },
  { label: "附近交通", value: "近地铁 2 号线" },
] as const;
