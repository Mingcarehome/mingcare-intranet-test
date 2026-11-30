(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,15034,e=>{"use strict";var t=e.i(43476),s=e.i(74431),a=e.i(71645),r=e.i(18566),n=e.i(17927),i=e.i(37066),l=e.i(52361),o=e.i(77768);e.s(["default",0,function(){let e,[c,m]=(0,a.useState)(null),[d,u]=(0,a.useState)(!0),[x,h]=(0,a.useState)([]),[p,b]=(0,a.useState)([]),[f,y]=(0,a.useState)([]),[g,v]=(0,a.useState)(null),[_,j]=(0,a.useState)("all"),[N,$]=(0,a.useState)("all"),[w,q]=(0,a.useState)("all"),[C,k]=(0,a.useState)(!1),[S,M]=(0,a.useState)([]),[F,z]=(0,a.useState)(!1),[E,L]=(0,a.useState)([]),[D,A]=(0,a.useState)(null),T=(0,r.useRouter)(),K=(0,a.useRef)(!1),P=(0,a.useRef)(!1),R=(0,a.useRef)(0),H=!d&&!g&&null!==D,I=async()=>{if(!K.current||!P.current)return;let e=++R.current,t=!1,s=()=>!t&&K.current&&e===R.current;u(!0),A(null);try{v(null);let t=(e,t=500)=>{let a=null;return(0,i.f)(async(t,r)=>{if(!s()||null!==a&&t>=a)return{data:[],error:null};let n=await e(t,r,0===t?"exact":void 0);if(0===t&&!n.error&&"number"==typeof n.count&&Number.isSafeInteger(n.count)&&n.count>=(n.data?.length??0)&&(a=n.count),!n.error&&null!==a&&t<a&&!n.data?.length)throw Error("佣金資料有更新，請重新載入");return n},t)},[a,r,l,o]=await Promise.all([t(async(e,t,s)=>{let a=await n.supabase.from("commission_rate_introducer").select("*",{count:s}).order("id").range(e,t);return a.error&&("PGRST116"===a.error.code||a.error.message?.includes("does not exist"))?{data:[],error:null}:a}),t((e,t,s)=>n.supabase.from("customer_personal_data").select("customer_id, customer_name, introducer, voucher_number",{count:s}).eq("customer_type","社區券客戶").order("id").range(e,t)),t((e,t,s)=>n.supabase.from("customer_personal_data").select("introducer",{count:s}).not("introducer","is",null).order("id").range(e,t)),t((e,t,s)=>n.supabase.from("billing_salary_data").select("customer_id, service_date, service_hours, service_fee, project_category",{count:s}).order("id").range(e,t),1e3)]);if(!s())return;let c=new Set;l.forEach(e=>{e.introducer&&c.add(e.introducer)});let m=new Map;for(let e of a)m.has(e.introducer)||m.set(e.introducer,e);let d=r.filter(e=>m.has(e.introducer)),u=new Set(d.map(e=>e.customer_id)),x=new Map;for(let e of o){if(!u.has(e.customer_id)||"MC街客"===e.project_category||"Steven140"===e.project_category)continue;let t=x.get(e.customer_id);t?t.push(e):x.set(e.customer_id,[e])}let p=new Map;d.forEach(e=>{x.get(e.customer_id)?.forEach(t=>{let s=new Date(t.service_date).toISOString().substring(0,7),a=`${e.customer_id}-${s}`;p.has(a)||p.set(a,{customer_id:e.customer_id,customer_name:e.customer_name,introducer:e.introducer,service_month:s,monthly_hours:0,monthly_fee:0,first_service_date:t.service_date,voucher_number:e.voucher_number||""});let r=p.get(a);r.monthly_hours=Math.round((r.monthly_hours+(Number(t.service_hours)||0))*100)/100,r.monthly_fee=Math.round((r.monthly_fee+(Number(t.service_fee)||0))*100)/100,t.service_date<r.first_service_date&&(r.first_service_date=t.service_date)})});let f=[],g=new Map;Array.from(p.values()).sort((e,t)=>e.service_month.localeCompare(t.service_month)).forEach(e=>{let t=e.monthly_fee>=6e3,s=0,a=0,r=e.customer_id,n=(g.get(r)||0)+1;g.set(r,n),a=n;let i=m.get(e.introducer);if(i){let e=1===n?i.first_month_commission:i.subsequent_month_commission;s=t?e:0}f.push({...e,is_qualified:t,month_sequence:a,commission_amount:s})});let _=new Map;f.forEach(e=>{_.has(e.introducer)||_.set(e.introducer,{introducer:e.introducer,total_commission:0,first_month_count:0,subsequent_month_count:0,customers:[]});let t=_.get(e.introducer);t.customers.push(e),t.total_commission=Math.round((t.total_commission+e.commission_amount)*100)/100,1===e.month_sequence?t.first_month_count++:e.month_sequence>1&&t.subsequent_month_count++}),b(a),L(Array.from(c).sort()),y(f),h(Array.from(_.values())),A(e)}catch(e){s()&&v(e.message||"獲取數據失敗")}finally{s()&&u(!1),t=!0}},W=e=>new Intl.NumberFormat("zh-HK",{style:"currency",currency:"HKD",minimumFractionDigits:0}).format(e),G=e=>{let[t,s]=e.split("-");return`${t}年${s}月`},O=(e=f,"all"!==_&&(e.length,e=e.filter(e=>e.introducer===_)),"all"!==N&&(e.length,e=e.filter(e=>e.service_month.startsWith(N))),"all"!==w&&(e.length,e=e.filter(e=>e.service_month.endsWith(`-${w.padStart(2,"0")}`))),e.reduce((e,t)=>e+t.commission_amount,0),"all"!==w&&e.length>0&&e.forEach((e,t)=>{}),e),B=Array.from(new Set(f.map(e=>e.service_month.split("-")[0]))).sort(),Q=new Map;O.forEach(e=>{Q.has(e.introducer)||Q.set(e.introducer,{introducer:e.introducer,total_commission:0,first_month_count:0,subsequent_month_count:0,customers:[]});let t=Q.get(e.introducer);t.customers.push(e),e.is_qualified&&(t.total_commission=Math.round((t.total_commission+e.commission_amount)*100)/100,1===e.month_sequence?t.first_month_count++:t.subsequent_month_count++)});let U=Array.from(Q.values()),J=O.reduce((e,t)=>e+t.commission_amount,0);return((0,a.useEffect)(()=>{K.current=!0,P.current=!1;let e=++R.current,t=()=>K.current&&e===R.current;return(async()=>{try{let{data:{user:e},error:s}=await n.supabase.auth.getUser();if(!t())return;if(s)throw s;e?(P.current=!0,m(e),await I()):(T.push("/"),u(!1))}catch(e){t()&&(v(e instanceof Error?e.message:"未能核實登入，請重新登入"),u(!1))}})(),()=>{K.current=!1,P.current=!1,R.current+=1}},[T]),d)?(0,t.jsx)(o.f,{message:"正在載入佣金數據..."}):g?(0,t.jsx)("div",{className:"min-h-screen bg-bg-primary flex items-center justify-center",children:(0,t.jsx)("div",{className:"text-center card-apple max-w-md mx-4",children:(0,t.jsxs)("div",{className:"card-apple-content",children:[(0,t.jsx)("h2",{className:"text-lg font-semibold text-red-600 mb-4",children:"載入數據時發生錯誤"}),(0,t.jsx)("p",{className:"text-text-secondary mb-4",children:g}),(0,t.jsx)("button",{onClick:c?I:()=>T.push("/"),className:"btn-apple-primary",children:c?"重新載入":"返回登入"})]})})}):(0,t.jsxs)("div",{className:"min-h-screen bg-bg-primary",children:[(0,t.jsx)("header",{className:"card-apple border-b border-border-light fade-in-apple sticky top-0 z-10",children:(0,t.jsx)("div",{className:"px-3 sm:px-6 lg:px-8",children:(0,t.jsxs)("div",{className:"flex justify-between items-center py-3 sm:py-6 lg:py-8",children:[(0,t.jsxs)("div",{className:"flex-1 min-w-0",children:[(0,t.jsx)("h1",{className:"text-base sm:text-xl lg:text-2xl font-bold text-text-primary mb-1 truncate",children:"佣金計算"}),(0,t.jsx)("p",{className:"text-xs sm:text-sm text-text-secondary hidden md:block",children:"計算業務佣金、獎金及績效獎勵"}),(0,t.jsx)("p",{className:"text-xs text-orange-600 mt-1",children:"達標：月費 ≥ $6,000"})]}),(0,t.jsxs)("div",{className:"flex gap-2 ml-2 sm:ml-3 flex-shrink-0",children:[(0,t.jsx)("button",{onClick:()=>T.push("/commissions/voucher-commission"),className:"btn-apple-primary text-xs px-2 sm:px-3 py-2 bg-purple-600 hover:bg-purple-700",children:"📊 社區券佣金"}),(0,t.jsx)("button",{onClick:()=>T.push("/dashboard"),className:"btn-apple-secondary text-xs px-2 sm:px-3 py-2",children:"返回"})]})]})})}),(0,t.jsxs)("main",{className:"px-3 sm:px-6 lg:px-8 py-3 sm:py-6 lg:py-8",children:[(0,t.jsx)("div",{className:"card-apple fade-in-apple mb-4 sm:mb-6",children:(0,t.jsx)("div",{className:"card-apple-content",children:(0,t.jsxs)("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 sm:gap-4",children:[(0,t.jsxs)("div",{children:[(0,t.jsx)("label",{className:"block text-xs sm:text-sm font-medium text-text-primary mb-1 sm:mb-2",children:"介紹人："}),(0,t.jsxs)("select",{value:_,onChange:e=>j(e.target.value),className:"form-input-apple w-full text-xs sm:text-sm",children:[(0,t.jsx)("option",{value:"all",children:"全部介紹人"}),(0,l.S)(f.map(e=>e.introducer)).map(e=>(0,t.jsx)("option",{value:e,children:e},e))]})]}),(0,t.jsxs)("div",{children:[(0,t.jsx)("label",{className:"block text-xs sm:text-sm font-medium text-text-primary mb-1 sm:mb-2",children:"年份："}),(0,t.jsxs)("select",{value:N,onChange:e=>$(e.target.value),className:"form-input-apple w-full text-xs sm:text-sm",children:[(0,t.jsx)("option",{value:"all",children:"全部年份"}),B.map(e=>(0,t.jsxs)("option",{value:e,children:[e,"年"]},e))]})]}),(0,t.jsxs)("div",{children:[(0,t.jsx)("label",{className:"block text-xs sm:text-sm font-medium text-text-primary mb-1 sm:mb-2",children:"月份："}),(0,t.jsxs)("select",{value:w,onChange:e=>q(e.target.value),className:"form-input-apple w-full text-xs sm:text-sm",children:[(0,t.jsx)("option",{value:"all",children:"全部月份"}),["01","02","03","04","05","06","07","08","09","10","11","12"].map(e=>(0,t.jsxs)("option",{value:e,children:[e,"月"]},e))]})]}),(0,t.jsxs)("div",{className:"sm:col-span-2 lg:col-span-2 grid grid-cols-2 sm:flex sm:items-end gap-2 sm:space-x-2",children:[(0,t.jsx)("button",{onClick:()=>{j("all"),$("all"),q("all")},className:"btn-apple-secondary text-xs sm:text-sm py-2 sm:py-3 sm:flex-1",children:"清除篩選"}),(0,t.jsx)("button",{onClick:I,className:"btn-apple-primary text-xs sm:text-sm py-2 sm:py-3 sm:flex-1",children:"重新載入"}),(0,t.jsx)("button",{onClick:()=>{if(!H||D!==R.current)return void alert("請先完成佣金數據載入，再匯出報表");try{let e=new Map;O.forEach(t=>{e.has(t.service_month)||e.set(t.service_month,[]),e.get(t.service_month).push(t)});let t=Array.from(e.keys()).sort(),a=0,r=0,n=0,i=0,o=0,c=new Set,m=t.map(t=>{let s=e.get(t),[l,m]=t.split("-"),d=new Map;s.forEach(e=>{e.commission_amount>0&&(d.has(e.introducer)||d.set(e.introducer,[]),d.get(e.introducer).push(e))});let u=s.reduce((e,t)=>e+t.monthly_fee,0),x=s.reduce((e,t)=>e+t.monthly_hours,0),h=s.filter(e=>e.is_qualified).length,b=s.filter(e=>!e.is_qualified&&e.commission_amount>0).length,f=s.reduce((e,t)=>e+(t.commission_amount||0),0);return a=Math.round((a+u)*100)/100,r=Math.round((r+x)*100)/100,n+=h,i+=b,o=Math.round((o+f)*100)/100,Array.from(d.keys()).forEach(e=>{c.add(e)}),d.forEach((e,t)=>{e.reduce((e,t)=>e+(t.commission_amount||0),0),e.filter(e=>e.is_qualified).length,e.filter(e=>!e.is_qualified).length,e.filter(e=>1===e.month_sequence).length,e.filter(e=>e.month_sequence>1).length,e.forEach(e=>{})}),{year:l,month:m,qualifiedCustomers:h,unqualifiedCustomers:b,totalHours:x,totalFee:u,totalCommission:f,commissions:Array.from(d.entries()).map(([e,t])=>{let s=t.filter(e=>e.commission_amount>0),a=s.filter(e=>e.is_qualified),r=s.filter(e=>!e.is_qualified),n=s.reduce((e,t)=>e+t.monthly_fee,0),i=s.reduce((e,t)=>e+t.commission_amount,0),l=p.find(t=>t.introducer===e)?.first_month_commission||0;return{introducerName:e,rate:l,qualifiedCustomers:a.length,unqualifiedCustomers:r.length,totalFee:n,amount:i,customerDetails:t.map(e=>({customerName:e.customer_name,customerId:e.customer_id,hours:e.monthly_hours,fee:e.monthly_fee,isQualified:e.is_qualified,commission:e.commission_amount}))}}),allCustomers:s.map(e=>({customerName:e.customer_name,customerId:e.customer_id,voucherNumber:e.voucher_number||"",introducer:e.introducer,hours:e.monthly_hours,fee:e.monthly_fee,isQualified:e.is_qualified,commission:e.commission_amount}))}}),d=new Map,u=new Map;O.forEach(e=>{let t=`${e.introducer}-${e.customer_id}`;u.has(t)||u.set(t,{introducer:e.introducer,customer_id:e.customer_id,customer_name:e.customer_name,total_fee:0,total_commission:0,is_qualified:e.is_qualified});let s=u.get(t);s.total_fee=Math.round((s.total_fee+e.monthly_fee)*100)/100,s.total_commission=Math.round((s.total_commission+e.commission_amount)*100)/100,s.is_qualified=s.is_qualified||e.is_qualified}),u.forEach(e=>{if(e.is_qualified&&e.total_commission>0){d.has(e.introducer)||d.set(e.introducer,{introducerName:e.introducer,qualifiedCustomers:0,unqualifiedCustomers:0,totalServiceFee:0,totalCommission:0});let t=d.get(e.introducer);e.is_qualified?t.qualifiedCustomers+=1:t.unqualifiedCustomers+=1,t.totalServiceFee=Math.round((t.totalServiceFee+e.total_fee)*100)/100,t.totalCommission=Math.round((t.totalCommission+e.total_commission)*100)/100}});let x=Array.from(d.values()).sort((e,t)=>e.introducerName.localeCompare(t.introducerName,"zh-TW")),h=`
        <!DOCTYPE html>
        <html lang="zh-TW">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>佣金計算報告</title>
          <style>
            body {
              font-family: 'Microsoft JhengHei', '微軟正黑體', Arial, sans-serif;
              margin: 20px;
              font-size: 12px;
              line-height: 1.4;
            }
            
            .header {
              text-align: center;
              margin-bottom: 30px;
              border-bottom: 2px solid #428bca;
              padding-bottom: 15px;
              position: relative;
            }
            
            .header h1 {
              color: #428bca;
              margin: 0;
              font-size: 24px;
            }
            
            .save-pdf-btn {
              position: absolute;
              top: 10px;
              right: 10px;
              background-color: #428bca;
              color: white;
              border: none;
              padding: 10px 20px;
              border-radius: 5px;
              cursor: pointer;
              font-size: 14px;
              font-weight: bold;
            }
            
            .save-pdf-btn:hover {
              background-color: #357abd;
            }
            
            .date-range {
              color: #666;
              margin-top: 10px;
              font-size: 14px;
            }
            
            .filters {
              margin-top: 10px;
              font-size: 12px;
              color: #888;
            }
            
            .month-section {
              margin-bottom: 30px;
              page-break-inside: avoid;
            }
            
            .month-header {
              background-color: #f8f9fa;
              padding: 10px;
              border-left: 4px solid #428bca;
              margin-bottom: 15px;
            }
            
            .month-title {
              font-size: 16px;
              font-weight: bold;
              color: #428bca;
              margin: 0;
            }
            
            .month-summary {
              display: flex;
              justify-content: space-around;
              background-color: #e7f3ff;
              padding: 10px;
              border-radius: 5px;
              margin: 10px 0;
            }
            
            .summary-item {
              text-align: center;
            }
            
            .summary-label {
              font-weight: bold;
              color: #428bca;
              display: block;
              font-size: 11px;
            }
            
            .summary-value {
              font-size: 14px;
              font-weight: bold;
              color: #333;
            }
            
            .commissions-table {
              width: 100%;
              border-collapse: collapse;
              margin-top: 10px;
            }
            
            .commissions-table th,
            .commissions-table td {
              border: 1px solid #ddd;
              padding: 8px;
              text-align: left;
            }
            
            .commissions-table th {
              background-color: #428bca;
              color: white;
              font-weight: bold;
            }
            
            .commissions-table tr:nth-child(even) {
              background-color: #f9f9f9;
            }
            
            .customer-details {
              margin: 20px 0;
            }
            
            .customer-details h4 {
              color: #428bca;
              border-bottom: 1px solid #ddd;
              padding-bottom: 5px;
              margin-bottom: 10px;
            }
            
            .customer-table {
              width: 100%;
              border-collapse: collapse;
              margin-bottom: 20px;
              font-size: 11px;
            }
            
            .customer-table th,
            .customer-table td {
              border: 1px solid #ddd;
              padding: 6px;
              text-align: left;
            }
            
            .customer-table th {
              background-color: #f5f5f5;
              font-weight: bold;
              color: #333;
            }
            
            .customer-table tr.qualified {
              background-color: #e8f5e8;
            }
            
            .customer-table tr.not-qualified {
              background-color: #ffe8e8;
            }
            
            .number {
              text-align: right;
            }
            
            .introducer-summary-table {
              width: 100%;
              border-collapse: collapse;
              margin: 20px 0;
            }
            
            .introducer-summary-table th,
            .introducer-summary-table td {
              border: 1px solid #ddd;
              padding: 10px;
              text-align: left;
            }
            
            .introducer-summary-table th {
              background-color: #428bca;
              color: white;
              font-weight: bold;
            }
            
            .introducer-summary-table tr:nth-child(even) {
              background-color: #f9f9f9;
            }
            
            .overall-summary {
              margin-top: 40px;
              padding: 20px;
              border: 2px solid #428bca;
              background-color: #f8f9fa;
              page-break-inside: avoid;
            }
            
            .overall-summary h2 {
              text-align: center;
              color: #428bca;
              margin-bottom: 20px;
            }
            
            .total-stats {
              display: flex;
              justify-content: space-around;
              margin-top: 15px;
            }
            
            .total-stat {
              text-align: center;
            }
            
            .total-stat-label {
              font-weight: bold;
              color: #428bca;
              display: block;
              margin-bottom: 5px;
            }
            
            .total-stat-value {
              font-size: 18px;
              font-weight: bold;
              color: #333;
            }
            
            @media print {
              body { margin: 15px; }
              .month-section { page-break-inside: avoid; }
              .overall-summary { page-break-inside: avoid; }
              .save-pdf-btn { display: none; }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <button class="save-pdf-btn" data-intranet-print>儲存為PDF</button>
            <h1>佣金計算報告</h1>
            <div class="date-range">
              生成日期: ${new Date().toLocaleDateString("zh-TW")}
            </div>
            <div class="filters">
              ${"all"!==_?`介紹人: ${_} | `:""}${"all"!==N?`年份: ${N} | `:""}${"all"!==w?`月份: ${w}`:""}
            </div>
          </div>
          
          ${m.map(e=>`
            <div class="month-section">
              <div class="month-header">
                <h3 class="month-title">${e.year}年${e.month}月 佣金統計</h3>
              </div>
              
              <div class="month-summary">
                <div class="summary-item">
                  <span class="summary-label">達標客戶</span>
                  <span class="summary-value">${e.qualifiedCustomers}</span>
                </div>
                <div class="summary-item">
                  <span class="summary-label">不達標客戶</span>
                  <span class="summary-value">${e.unqualifiedCustomers}</span>
                </div>
                <div class="summary-item">
                  <span class="summary-label">總服務時數</span>
                  <span class="summary-value">${e.totalHours.toFixed(1)}</span>
                </div>
                <div class="summary-item">
                  <span class="summary-label">總服務金額</span>
                  <span class="summary-value">$${e.totalFee.toLocaleString()}</span>
                </div>
                <div class="summary-item">
                  <span class="summary-label">總佣金</span>
                  <span class="summary-value">$${e.totalCommission.toLocaleString()}</span>
                </div>
              </div>
              
              <div class="customer-details">
                <h4>客戶明細</h4>
                <table class="customer-table">
                  <thead>
                    <tr>
                      <th>客戶編號</th>
                      <th>客戶姓名</th>
                      <th>CCSV 號碼</th>
                      <th>介紹人</th>
                      <th>服務時數</th>
                      <th>服務費用</th>
                      <th>達標狀態</th>
                      <th>佣金金額</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${e.allCustomers.map(e=>`
                      <tr class="${e.isQualified?"qualified":"not-qualified"}">
                        <td>${e.customerId}</td>
                        <td>${e.customerName}</td>
                        <td>${e.voucherNumber||"-"}</td>
                        <td>${(0,l.$)(e.introducer,"introducer")}</td>
                        <td class="number">${e.hours.toFixed(1)} 小時</td>
                        <td class="number">$${e.fee.toLocaleString()}</td>
                        <td style="text-align: center;">${e.isQualified?"✓ 達標":"✗ 不達標"}</td>
                        <td class="number">${e.commission>0?"$"+e.commission.toLocaleString():"$0"}</td>
                      </tr>
                    `).join("")}
                  </tbody>
                </table>
              </div>
              
              ${e.commissions.length>0?`
                <div class="customer-details">
                  <h4>介紹人佣金匯總</h4>
                  <table class="commissions-table">
                    <thead>
                      <tr>
                        <th>介紹人</th>
                        <th>達標客戶</th>
                        <th>不達標客戶</th>
                        <th>總服務金額</th>
                        <th>佣金金額</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${e.commissions.map(e=>`
                        <tr>
                          <td>${(0,l.$)(e.introducerName,"introducer")}</td>
                          <td class="number">${e.qualifiedCustomers}</td>
                          <td class="number">${e.unqualifiedCustomers}</td>
                          <td class="number">$${e.totalFee.toLocaleString()}</td>
                          <td class="number">$${e.amount.toLocaleString()}</td>
                        </tr>
                      `).join("")}
                    </tbody>
                  </table>
                </div>
              `:'<p style="text-align: center; color: #666; font-style: italic;">本月無佣金記錄</p>'}
            </div>
          `).join("")}
          
          <div class="overall-summary">
            <h2>總結報告</h2>
            
            <h3 style="color: #428bca; margin-bottom: 15px;">各介紹人統計明細</h3>
            <table class="introducer-summary-table">
              <thead>
                <tr>
                  <th>介紹人</th>
                  <th>達標客戶數</th>
                  <th>不達標客戶數</th>
                  <th>總服務金額</th>
                  <th>總佣金金額</th>
                </tr>
              </thead>
              <tbody>
                ${x.map(e=>`
                  <tr>
                    <td>${(0,l.$)(e.introducerName,"introducer")}</td>
                    <td class="number">${e.qualifiedCustomers}</td>
                    <td class="number">${e.unqualifiedCustomers}</td>
                    <td class="number">$${e.totalServiceFee.toLocaleString()}</td>
                    <td class="number">$${e.totalCommission.toLocaleString()}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
            
            <h3 style="color: #428bca; margin: 30px 0 15px 0;">整體統計總計</h3>
            <div class="total-stats">
              <div class="total-stat">
                <span class="total-stat-label">介紹人總數</span>
                <span class="total-stat-value">${c.size}</span>
              </div>
              <div class="total-stat">
                <span class="total-stat-label">總達標客戶</span>
                <span class="total-stat-value">${n}</span>
              </div>
              <div class="total-stat">
                <span class="total-stat-label">總不達標客戶</span>
                <span class="total-stat-value">${i}</span>
              </div>
              <div class="total-stat">
                <span class="total-stat-label">總服務時數</span>
                <span class="total-stat-value">${r.toFixed(1)}</span>
              </div>
              <div class="total-stat">
                <span class="total-stat-label">總服務金額</span>
                <span class="total-stat-value">$${a.toLocaleString()}</span>
              </div>
              <div class="total-stat">
                <span class="total-stat-label">總佣金</span>
                <span class="total-stat-value">$${o.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </body>
        </html>
      `,b=window.open("","_blank","width=1200,height=800,scrollbars=yes,resizable=yes");b?(b.document.write((0,s.d)(h)),b.document.close()):alert("請允許彈出視窗以顯示報告")}catch(e){alert("PDF導出失敗，請稍後再試")}},disabled:!H,className:"btn-apple-primary col-span-2 sm:col-span-1 sm:flex-1 bg-green-600 hover:bg-green-700 text-xs sm:text-sm py-2 sm:py-3",children:"📄 導出PDF"}),(0,t.jsx)("button",{onClick:()=>{let e=new Map(p.map(e=>[e.introducer,e]));M(E.map(t=>e.get(t)||{introducer:t,first_month_commission:0,subsequent_month_commission:0,voucher_commission_percentage:null})),k(!0)},className:"btn-apple-secondary col-span-2 sm:col-span-1 sm:flex-1 text-xs sm:text-sm py-2 sm:py-3",children:"⚙️ 佣金設定"})]})]})})}),C&&(0,t.jsxs)("div",{className:"card-apple mb-6 fade-in-apple",children:[(0,t.jsxs)("div",{className:"bg-bg-secondary px-4 sm:px-6 py-4 border-b border-border-light rounded-t-apple flex justify-between items-center",children:[(0,t.jsx)("h2",{className:"text-lg font-semibold text-text-primary",children:"介紹人佣金費率設定"}),(0,t.jsx)("button",{onClick:()=>k(!1),className:"text-text-secondary hover:text-text-primary",children:"✕"})]}),(0,t.jsxs)("div",{className:"p-4 sm:p-6",children:[(0,t.jsx)("div",{className:"overflow-x-auto",children:(0,t.jsxs)("table",{className:"w-full text-sm",children:[(0,t.jsx)("thead",{className:"bg-bg-secondary",children:(0,t.jsxs)("tr",{children:[(0,t.jsx)("th",{className:"px-4 py-3 text-left font-medium text-text-secondary",children:"介紹人"}),(0,t.jsx)("th",{className:"px-4 py-3 text-center font-medium text-text-secondary",children:"首月佣金 ($)"}),(0,t.jsx)("th",{className:"px-4 py-3 text-center font-medium text-text-secondary",children:"後續月份佣金 ($)"}),(0,t.jsx)("th",{className:"px-4 py-3 text-center font-medium text-text-secondary",children:"社區券佣金 (%)"})]})}),(0,t.jsx)("tbody",{className:"divide-y divide-border-light",children:S.map((e,s)=>(0,t.jsxs)("tr",{className:"hover:bg-bg-secondary transition-colors",children:[(0,t.jsx)("td",{className:"px-4 py-3 font-medium text-text-primary",children:(0,l.$)(e.introducer,"introducer")}),(0,t.jsx)("td",{className:"px-4 py-3 text-center",children:(0,t.jsx)("input",{type:"number",value:e.first_month_commission||0,onChange:e=>{let t=[...S];t[s].first_month_commission=parseFloat(e.target.value)||0,M(t)},className:"form-input-apple w-24 text-center text-sm",min:"0"})}),(0,t.jsx)("td",{className:"px-4 py-3 text-center",children:(0,t.jsx)("input",{type:"number",value:e.subsequent_month_commission||0,onChange:e=>{let t=[...S];t[s].subsequent_month_commission=parseFloat(e.target.value)||0,M(t)},className:"form-input-apple w-24 text-center text-sm",min:"0"})}),(0,t.jsx)("td",{className:"px-4 py-3 text-center",children:(0,t.jsx)("input",{type:"number",value:e.voucher_commission_percentage??"",onChange:e=>{let t=[...S];t[s].voucher_commission_percentage=e.target.value?parseFloat(e.target.value):null,M(t)},className:"form-input-apple w-24 text-center text-sm",placeholder:"不設定",min:"0",max:"100",step:"0.5"})})]},e.introducer))})]})}),(0,t.jsxs)("div",{className:"mt-4 flex justify-end gap-3",children:[(0,t.jsx)("button",{onClick:()=>k(!1),className:"btn-apple-secondary text-sm py-2 px-4",disabled:F,children:"取消"}),(0,t.jsx)("button",{onClick:async()=>{z(!0);try{let{error:e}=await n.supabase.rpc("save_commission_rates",{p_rates:S});if(e)throw e;alert("佣金費率已保存！"),k(!1),await I()}catch(e){alert("保存失敗，請重試")}finally{z(!1)}},className:"btn-apple-primary text-sm py-2 px-4",disabled:F,children:F?"保存中...":"保存設定"})]}),(0,t.jsxs)("div",{className:"mt-4 p-3 bg-blue-50 rounded-lg text-sm text-blue-800",children:[(0,t.jsx)("p",{children:(0,t.jsx)("strong",{children:"說明："})}),(0,t.jsxs)("ul",{className:"list-disc list-inside mt-1 space-y-1",children:[(0,t.jsxs)("li",{children:[(0,t.jsx)("strong",{children:"首月/後續月份佣金："}),"固定金額佣金（$800, $700 等）"]}),(0,t.jsxs)("li",{children:[(0,t.jsx)("strong",{children:"社區券佣金 (%)："}),"按社區券費率計算的百分比佣金（例如 15% = 服務費 × 15%）"]})]})]})]})]}),(0,t.jsxs)("div",{className:"grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-4 mb-4 sm:mb-6",children:[(0,t.jsx)("div",{className:"card-apple fade-in-apple",style:{animationDelay:"0.1s"},children:(0,t.jsxs)("div",{className:"card-apple-content text-center py-3 sm:py-4",children:[(0,t.jsx)("h3",{className:"text-xs sm:text-sm font-medium text-text-secondary mb-1 sm:mb-2",children:"總佣金"}),(0,t.jsx)("p",{className:"text-sm sm:text-xl font-bold text-mingcare-green",children:W(J)})]})}),(0,t.jsx)("div",{className:"card-apple fade-in-apple",style:{animationDelay:"0.2s"},children:(0,t.jsxs)("div",{className:"card-apple-content text-center py-3 sm:py-4",children:[(0,t.jsx)("h3",{className:"text-xs sm:text-sm font-medium text-text-secondary mb-1 sm:mb-2",children:"介紹人數量"}),(0,t.jsx)("p",{className:"text-sm sm:text-xl font-bold text-primary",children:U.length})]})}),(0,t.jsx)("div",{className:"card-apple fade-in-apple",style:{animationDelay:"0.3s"},children:(0,t.jsxs)("div",{className:"card-apple-content text-center py-3 sm:py-4",children:[(0,t.jsx)("h3",{className:"text-xs sm:text-sm font-medium text-text-secondary mb-1 sm:mb-2",children:"首月佣金"}),(0,t.jsx)("p",{className:"text-sm sm:text-xl font-bold text-mingcare-purple",children:U.reduce((e,t)=>e+t.first_month_count,0)})]})}),(0,t.jsx)("div",{className:"card-apple fade-in-apple",style:{animationDelay:"0.4s"},children:(0,t.jsxs)("div",{className:"card-apple-content text-center py-3 sm:py-4",children:[(0,t.jsx)("h3",{className:"text-xs sm:text-sm font-medium text-text-secondary mb-1 sm:mb-2",children:"後續月份"}),(0,t.jsx)("p",{className:"text-sm sm:text-xl font-bold text-mingcare-orange",children:U.reduce((e,t)=>e+t.subsequent_month_count,0)})]})})]}),(0,t.jsx)("div",{className:"space-y-4 sm:space-y-6",children:U.map((e,s)=>{let a;return(0,t.jsxs)("div",{className:"card-apple fade-in-apple",style:{animationDelay:`${.1*(s+1)}s`},children:[(0,t.jsx)("div",{className:"bg-bg-secondary px-3 sm:px-6 py-3 sm:py-4 border-b border-border-light rounded-t-apple",children:(0,t.jsxs)("div",{className:"flex flex-col sm:flex-row sm:justify-between sm:items-start",children:[(0,t.jsxs)("div",{className:"mb-2 sm:mb-0",children:[(0,t.jsxs)("h2",{className:"text-base sm:text-lg font-semibold text-text-primary mb-1",children:["介紹人：",(0,l.$)(e.introducer,"introducer")]}),(a=p.find(t=>t.introducer===e.introducer))?(0,t.jsxs)("div",{className:"text-xs sm:text-sm text-text-secondary",children:[(0,t.jsxs)("span",{className:"inline-block bg-blue-100 text-blue-800 px-2 py-1 rounded mr-2 text-xs",children:["首月: ",W(a.first_month_commission)]}),(0,t.jsxs)("span",{className:"inline-block bg-green-100 text-green-800 px-2 py-1 rounded",children:["後續: ",W(a.subsequent_month_commission)]})]}):(0,t.jsx)("div",{className:"text-sm text-red-600",children:"未設定佣金率"})]}),(0,t.jsxs)("div",{className:"text-right",children:[(0,t.jsxs)("p",{className:"text-lg font-bold text-mingcare-green",children:["總佣金：",W(e.customers.reduce((e,t)=>e+t.commission_amount,0))]}),(0,t.jsxs)("p",{className:"text-sm text-text-secondary",children:["首月：",e.first_month_count," | 後續：",e.subsequent_month_count]})]})]})}),(0,t.jsx)("div",{className:"hidden sm:block overflow-x-auto",children:(0,t.jsxs)("table",{className:"w-full text-sm",children:[(0,t.jsx)("thead",{className:"bg-bg-secondary",children:(0,t.jsxs)("tr",{children:[(0,t.jsx)("th",{className:"px-4 py-3 text-left font-medium text-text-secondary",children:"客戶編號"}),(0,t.jsx)("th",{className:"px-4 py-3 text-left font-medium text-text-secondary",children:"客戶姓名"}),(0,t.jsx)("th",{className:"px-4 py-3 text-left font-medium text-text-secondary",children:"服務月份"}),(0,t.jsx)("th",{className:"px-4 py-3 text-right font-medium text-text-secondary",children:"服務時數"}),(0,t.jsx)("th",{className:"px-4 py-3 text-right font-medium text-text-secondary",children:"服務費用"}),(0,t.jsx)("th",{className:"px-4 py-3 text-center font-medium text-text-secondary",children:"月份序號"}),(0,t.jsx)("th",{className:"px-4 py-3 text-right font-medium text-text-secondary",children:"佣金金額"})]})}),(0,t.jsx)("tbody",{className:"divide-y divide-border-light",children:e.customers.map((e,s)=>(0,t.jsxs)("tr",{className:"hover:bg-bg-secondary transition-colors",children:[(0,t.jsx)("td",{className:"px-4 py-3 text-text-primary",children:e.customer_id}),(0,t.jsx)("td",{className:"px-4 py-3 text-text-primary",children:e.customer_name}),(0,t.jsx)("td",{className:"px-4 py-3 text-text-secondary",children:G(e.service_month)}),(0,t.jsxs)("td",{className:"px-4 py-3 text-right text-text-secondary",children:[e.monthly_hours.toFixed(1),"h"]}),(0,t.jsx)("td",{className:"px-4 py-3 text-right text-text-secondary",children:W(e.monthly_fee)}),(0,t.jsx)("td",{className:"px-4 py-3 text-center",children:e.is_qualified?(0,t.jsx)("span",{className:`px-2 py-1 rounded-apple-sm text-xs font-medium ${1===e.month_sequence?"bg-blue-100 text-blue-800":"bg-green-100 text-green-800"}`,children:1===e.month_sequence?"首月":`第${e.month_sequence}月`}):(0,t.jsx)("span",{className:"px-2 py-1 rounded-apple-sm text-xs font-medium bg-red-100 text-red-800",children:"不達標"})}),(0,t.jsx)("td",{className:"px-4 py-3 text-right font-semibold",children:e.commission_amount>0?(0,t.jsx)("span",{className:"text-mingcare-green",children:W(e.commission_amount)}):(0,t.jsx)("span",{className:"text-text-secondary",children:"$0"})})]},`${e.customer_id}-${e.service_month}`))})]})}),(0,t.jsx)("div",{className:"sm:hidden space-y-3 p-3",children:e.customers.map((e,s)=>(0,t.jsxs)("div",{className:"bg-white border border-border-light rounded-xl p-3 space-y-2",children:[(0,t.jsxs)("div",{className:"flex justify-between items-start",children:[(0,t.jsxs)("div",{children:[(0,t.jsx)("div",{className:"font-medium text-text-primary text-sm",children:e.customer_name}),(0,t.jsx)("div",{className:"text-xs text-text-secondary",children:e.customer_id})]}),(0,t.jsx)("div",{className:"text-right",children:e.is_qualified?(0,t.jsx)("span",{className:`px-2 py-1 rounded text-xs font-medium ${1===e.month_sequence?"bg-blue-100 text-blue-800":"bg-green-100 text-green-800"}`,children:1===e.month_sequence?"首月":`第${e.month_sequence}月`}):(0,t.jsx)("span",{className:"px-2 py-1 rounded text-xs font-medium bg-red-100 text-red-800",children:"不達標"})})]}),(0,t.jsxs)("div",{className:"grid grid-cols-2 gap-2 text-xs",children:[(0,t.jsxs)("div",{children:[(0,t.jsx)("span",{className:"text-text-secondary",children:"服務月份："}),(0,t.jsx)("span",{className:"text-text-primary",children:G(e.service_month)})]}),(0,t.jsxs)("div",{children:[(0,t.jsx)("span",{className:"text-text-secondary",children:"服務時數："}),(0,t.jsxs)("span",{className:"text-text-primary",children:[e.monthly_hours.toFixed(1),"h"]})]}),(0,t.jsxs)("div",{children:[(0,t.jsx)("span",{className:"text-text-secondary",children:"服務費用："}),(0,t.jsx)("span",{className:"text-text-primary",children:W(e.monthly_fee)})]}),(0,t.jsxs)("div",{children:[(0,t.jsx)("span",{className:"text-text-secondary",children:"佣金金額："}),e.commission_amount>0?(0,t.jsx)("span",{className:"font-semibold text-mingcare-green",children:W(e.commission_amount)}):(0,t.jsx)("span",{className:"text-text-secondary",children:"$0"})]})]})]},`${e.customer_id}-${e.service_month}`))})]},e.introducer)})}),0===U.length&&!d&&(0,t.jsx)("div",{className:"card-apple fade-in-apple",children:(0,t.jsxs)("div",{className:"card-apple-content text-center py-12",children:[(0,t.jsx)("div",{className:"mx-auto w-16 h-16 bg-bg-tertiary rounded-full flex items-center justify-center mb-4",children:(0,t.jsx)("svg",{className:"h-8 w-8 text-text-tertiary",fill:"none",viewBox:"0 0 24 24",stroke:"currentColor",children:(0,t.jsx)("path",{strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:1.5,d:"M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"})})}),(0,t.jsx)("h3",{className:"text-lg font-semibold text-text-primary mb-2",children:"暫無符合條件的佣金數據"}),(0,t.jsx)("p",{className:"text-text-secondary",children:"請檢查是否有符合計算條件的客戶和服務記錄"})]})})]})]})}])},52361,e=>{"use strict";let t=["Kanas Leung","Gify Kan","Tracy Yau"];function s(e){return"Joe Cheung"!==e}function a(e){return s(e)&&e?.trim().toLowerCase()!=="candy ho"}e.s(["G",0,["Kanas Leung","Gify Kan","Tracy Yau","Steven Kwok","Dr.Lee","Annie","Janet","陸sir","吳翹政","余翠英","陳小姐MC01","曾先生","梁曉峰","raymond"],"v",0,t,"S",0,function(e){return[...new Set([...e,"Gify Kan"])].filter(a)},"r",0,s,"O",0,function(e){return!!e&&!t.some(t=>t===e)},"B",0,a,"$",0,function(e,t){return s(e)?e??"":"handler"===t?"已停用經手人":"introducer"===t?"已停用介紹人":"已停用負責人"}])}]);