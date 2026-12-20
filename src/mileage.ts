export type MileageItem={name:string;price:number;quantity:number};
export type CustomMileageItem=MileageItem & {id:string};
export const mileageCatalog:{group:string;items:MileageItem[]}[]=[
 {group:'遊戲類',items:[
  {name:'護身符',price:250,quantity:1},{name:'原地復活術',price:340,quantity:1},{name:'天氣',price:350,quantity:1},{name:'瞬移石',price:200,quantity:1},
  {name:'白金神奇剪刀',price:7100,quantity:1},{name:'神奇剪刀',price:3900,quantity:1},
  {name:'一般喇叭x13',price:9900,quantity:13},{name:'道具喇叭x13',price:12000,quantity:13}]},
 {group:'寵物',items:[{name:'生命之水30日',price:3200,quantity:1},{name:'生命之水90日',price:8600,quantity:1},{name:'生命之水180日',price:16300,quantity:1},{name:'技能格子',price:5400,quantity:1},{name:'寵物裝備',price:2900,quantity:1}]},
 {group:'潛能',items:[{name:'罕見寶珠',price:800,quantity:1},{name:'罕見保底 (120顆)',price:96000,quantity:1},{name:'傳說寶珠',price:2150,quantity:1},{name:'傳說保底 (180顆)',price:387000,quantity:1},{name:'罕見附加寶珠',price:630,quantity:1},{name:'罕見附加保底 (120顆)',price:75600,quantity:1},{name:'傳說附加寶珠',price:1600,quantity:1},{name:'傳說附加保底 (180顆)',price:288000,quantity:1}]},
 {group:'外觀造型',items:[{name:'髮型 + 整形',price:9600,quantity:1},{name:'膚色',price:9900,quantity:1},{name:'外觀裝備 (頭盔 & 套服 & 手套 & 鞋子)',price:13400,quantity:1},{name:'外觀披風',price:3900,quantity:1},{name:'外觀武器',price:3900,quantity:1},{name:'外觀盾牌',price:3200,quantity:1},{name:'外觀飾品 (臉飾、眼飾、耳環)',price:3200,quantity:1}]},
 {group:'其他',items:[{name:'30天交易VIP',price:12900,quantity:1},{name:'90天交易VIP',price:34800,quantity:1},{name:'180天交易VIP',price:65700,quantity:1},{name:'背包欄位擴充券',price:4800,quantity:1},{name:'角色欄位擴充券',price:9900,quantity:1}]}
];
export function netMileage(gross:number){return Math.max(0,gross)*.99}
/** gross is the mileage received per 1,000,000 mesos, before the 1% fee.
 * The number of batches purchased does not change the unit exchange rate.
 */
export function unitMesoPrice(item:MileageItem,gross:number):number|null{
 const actual=netMileage(gross);
 if(actual<=0||item.quantity<=0)return null;
 return Math.round(1000000/actual*item.price/item.quantity);
}
