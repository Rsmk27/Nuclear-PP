var hd=Object.defineProperty;var ud=(n,t,e)=>t in n?hd(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var qo=(n,t,e)=>ud(n,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))i(a);new MutationObserver(a=>{for(const s of a)if(s.type==="childList")for(const r of s.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(a){const s={};return a.integrity&&(s.integrity=a.integrity),a.referrerPolicy&&(s.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?s.credentials="include":a.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(a){if(a.ep)return;a.ep=!0;const s=e(a);fetch(a.href,s)}})();const pd={currentSceneId:"plant",selectedComponentId:null,cutaway:!0,exploded:!1,explodeProgress:0,flowVisible:!0,labelsVisible:!0,labelFilter:"all",mcrWorkspace:"3d",activeCameraPreset:"iso",isPlaying:!0,showLegend:!0,loading:!1,error:null,toasts:[]};let fd=1;const wt={state:{...pd,toasts:[]},listeners:new Set,subscribe(n){return typeof n!="function"?()=>{}:(this.listeners.add(n),()=>{this.listeners.delete(n)})},getState(){return{...this.state,toasts:this.state.toasts.map(n=>({...n}))}},set(n){if(!n||typeof n!="object")return this.state;Object.assign(this.state,n);for(const t of this.listeners)try{t(this.state,n)}catch(e){console.error("[AppStore] subscriber error:",e)}return this.state},addToast(n,t="info",e=3500){const i=fd++,a={id:i,message:String(n??""),type:t,timestamp:Date.now()},s=[...this.state.toasts,a].slice(-5);return this.set({toasts:s}),e>0&&typeof setTimeout=="function"&&setTimeout(()=>{this.dismissToast(i)},e),i},dismissToast(n){const t=this.state.toasts.filter(e=>e.id!==n);t.length!==this.state.toasts.length&&this.set({toasts:t})},resetViewDefaults(){this.set({cutaway:!0,exploded:!1,flowVisible:!0,labelsVisible:!0,labelFilter:"all",activeCameraPreset:"iso"})}},ge=(n,t,e)=>Math.max(t,Math.min(e,n)),qi=(n,t=0)=>typeof n=="number"&&Number.isFinite(n)?n:t;function zs(n){return typeof n!="number"||!Number.isFinite(n)||Math.abs(n)>=900?"STABLE":`${n>=0?"+":""}${n.toFixed(1)} s`}function Y(n,t=1,e="",i=0){const a=qi(n,i),s=t>0?a.toFixed(t):String(Math.round(a));return e?`${s} ${e}`:s}const Yo={powerFraction:1,simTime:0,plantMode:"MODE 1 • POWER OP",scenarioId:"normal",neutronFluxPct:100,thermalPowerMW:3100,reactivityPcm:0,reactorPeriodSec:999.9,rodBankSteps:201,controlRodInsertionPct:12,boronPpm:450,coreDeltaTC:34,fuelCenterlineTempC:1185,dnbrEstimate:2.18,tSatPrimaryC:344.8,subcoolingMarginC:18.8,scramActive:!1,autoControl:!0,primaryPressureMPa:15.5,primaryHotTempC:326,primaryColdTempC:292,primaryFlowKgS:17500,rcp1On:!0,rcp2On:!0,rcp1Rpm:1485,rcp2Rpm:1485,loop1FlowPct:100,loop2FlowPct:100,pzrLevelPct:58,pzrHeaterKw:240,pzrHeaterMode:"AUTO",pzrSprayPct:8,pzrSprayMode:"AUTO",steamPressureMPa:6.8,steamTempC:285,steamFlowKgS:1720,sg1LevelPct:52,sg2LevelPct:52,steamValvePct:100,msrReheatTempC:267,turbineRpm:1500,turbineVibUm:26,turbineIsoEffPct:88.4,condenserPressureKPa:5,condenserTempC:33,feedwaterTempC:227,feedwaterFlowKgS:1720,mfp1On:!0,mfp2On:!0,mfp1Rpm:4950,mfp2Rpm:4950,feedPumpPressureMPa:7.45,coolingInletTempC:22,coolingOutletTempC:32,coolingFlowM3S:48,heatRejectedMW:2050,cwp1On:!0,cwp2On:!0,basinLevelPct:82.5,towerApproachC:4.2,towerRangeC:10,evaporationM3S:.86,makeupM3S:.86,makeupValveOpen:!0,containmentPressureKPa:101.3,containmentTempC:28.5,containmentHumidityPct:44,containmentRadMSvH:.002,containmentSprayOn:!1,containmentSprayMode:"AUTO",containmentIsolated:!1,eccsAccumMPa:4.2,rwstLevelPct:96.5,chargingFlowKgS:5.2,letdownFlowKgS:5.2,vctLevelPct:62,sfpTempC:31.4,sfpLevelPct:98.2,sfpFlowKgS:110,edgAStatus:"STANDBY",edgBStatus:"STANDBY",gridBreakerClosed:!0,gridVoltageKV:400,electricalPowerMW:1050,auxLoadMW:48,netElectricalMW:1002,generatorFreqHz:50,genMVA:1105,genMvar:345,statorCurrentKA:25.5,thermalEffPct:33.9,netEfficiencyPct:32.3,heatRateKJ:10628,capacityFactorPct:100,availabilityPct:100,cumulativeMWh:12450};function Ko(){return{RX_TRIP:{id:"alm-rx-trip",tag:"RX_TRIP",code:"RX TRIP",sev:"crit",active:!1,ack:!0,label:"Reactor Protection Trip (SCRAM)"},PZR_PRESS:{id:"alm-pzr-press",tag:"PZR_PRESS",code:"PZR PRESS",sev:"crit",active:!1,ack:!0,label:"Pressurizer Pressure Deviation (<14.8 or >16.05 MPa)"},SUBCOOL:{id:"alm-subcool",tag:"SUBCOOL",code:"SUBCOOL",sev:"crit",active:!1,ack:!0,label:"Core Subcooling Margin Low (<12.0 °C)"},RCP1_TRIP:{id:"alm-rcp1",tag:"RCP1_TRIP",code:"RCP-1 TRP",sev:"warn",active:!1,ack:!0,label:"Reactor Coolant Pump 1 Tripped"},RCP2_TRIP:{id:"alm-rcp2",tag:"RCP2_TRIP",code:"RCP-2 TRP",sev:"warn",active:!1,ack:!0,label:"Reactor Coolant Pump 2 Tripped"},CORE_DT:{id:"alm-core-dt",tag:"CORE_DT",code:"CORE ΔT",sev:"warn",active:!1,ack:!0,label:"Core Delta-T High (>39.0 °C)"},PZR_LVL:{id:"alm-pzr-lvl",tag:"PZR_LVL",code:"PZR LVL",sev:"warn",active:!1,ack:!0,label:"Pressurizer Level Deviation (<30% or >75%)"},GEN_52G:{id:"alm-gen-52g",tag:"GEN_52G",code:"GEN 52G",sev:"warn",active:!1,ack:!0,label:"Main Generator Breaker 52G Open"},CNMT_PRESS:{id:"alm-cnmt-press",tag:"CNMT_PRESS",code:"CNMT PRESS",sev:"crit",active:!1,ack:!0,label:"Containment Pressure High (>110 kPa)"},RMS_RAD:{id:"alm-rms-rad",tag:"RMS_RAD",code:"RMS RAD",sev:"crit",active:!1,ack:!0,label:"Containment Radiation Area Monitor High (>0.05 mSv/h)"}}}const St={data:{...Yo},targetPower:1,scramElapsed:0,cnmtDrillElapsed:0,lastSampleTime:0,eventSeq:0,history:[],events:[],alarms:Ko(),formatPeriod:zs,formatMetric:Y,init(){this.data={...Yo},this.targetPower=1,this.scramElapsed=0,this.cnmtDrillElapsed=0,this.lastSampleTime=0,this.eventSeq=0,this.alarms=Ko(),this.history=[];for(let n=-59;n<=0;n++){const t=+(n*.5).toFixed(1),e=Math.sin(n*.35)*.25,i=Math.round(3100+e*12),a=Math.round(1050+e*4),s=+(a-48).toFixed(1),r=+(s/i*100).toFixed(1);this.history.push({t,thMW:i,elMW:a,netMW:s,rodPct:+(88.2+e*.2).toFixed(1),fluxPct:+(100+e*.2).toFixed(1),tHot:+(326+e*.35).toFixed(1),tCold:+(292+e*.2).toFixed(1),pPrim:+(15.5+e*.03).toFixed(2),pSteam:+(6.8+e*.02).toFixed(2),pzrLvl:+(58+e*.5).toFixed(1),effPct:r,condKPa:+(5+e*.04).toFixed(2),coolOutC:+(32+e*.1).toFixed(1),cnmtKPa:+(101.3+e*.05).toFixed(2)})}this.events=[],this.logEvent("INFO","RPCS","Control Rod Bank D in AUTO (201/228 steps)."),this.logEvent("INFO","52G","Main Generator synchronized on 400.0 kV grid bus."),this.logEvent("INFO","RCS","RCP-1 & RCP-2 nominal at 1485 RPM; Subcooling +18.8 °C."),this.logEvent("INFO","CNMT","Containment atmospheric integrity normal (101.3 kPa, 28.5 °C)."),this.logEvent("INFO","MCR","Unit-1 PWR Digital Twin steady at 3100 MWth / 1002.0 MWe net.")},_formatSimTime(n){const t=Math.max(0,qi(n,0)),e=Math.floor(t/60),i=(t%60).toFixed(1).padStart(4,"0");return`T+${String(e).padStart(2,"0")}:${i}`},logEvent(n,t,e){this.events.unshift({seq:++this.eventSeq,tStr:this._formatSimTime(this.data.simTime),sev:n,tag:t,msg:e}),this.events.length>80&&(this.events.length=80)},scram(n="Operator Manual SCRAM Actuated"){this.data.scramActive||(this.data.scramActive=!0,this.scramElapsed=0,this.targetPower=0,this.data.gridBreakerClosed=!1,this.data.reactivityPcm=-3850,this.data.reactorPeriodSec=-18.5,this.logEvent("CRIT","RPCS",n),this.logEvent("CRIT","52G","Turbine Trip & Main Breaker 52G Opened automatically."))},resetTrip(){this.data.scramActive&&(this.data.scramActive=!1,this.data.scenarioId="normal",this.data.autoControl=!0,this.targetPower=.25,this.data.rodBankSteps=78,this.logEvent("OPER","RPCS","Reactor Trip Reset -> Startup Mode (25% target)."))},toggleAuto(n){const t=typeof n=="boolean"?n:!this.data.autoControl;this.data.autoControl=t,this.logEvent("OPER","RODS",`Rod Control switched to ${t?"AUTO":"MANUAL"}.`)},moveRods(n){if(this.data.scramActive)return;this.data.autoControl=!1;const t=Math.round(qi(n,0));this.data.rodBankSteps=ge(Math.round(this.data.rodBankSteps+t),0,228),this.targetPower=ge((this.data.rodBankSteps-28)/200,0,1),this.logEvent("OPER","RODS",`Manual rod step ${t>0?"+":""}${t} -> ${this.data.rodBankSteps}/228 steps.`)},setBoron(n){const t=Math.round(qi(n,0));this.data.boronPpm=ge(Math.round(this.data.boronPpm+t),0,2200),!this.data.scramActive&&!this.data.autoControl&&(this.targetPower=ge(this.targetPower-t*8e-4,0,1)),this.logEvent("OPER","CVCS",`RCS Boron adjusted by ${t>0?"+":""}${t} ppm -> ${this.data.boronPpm} ppm.`)},toggleRcp(n){const t=n===2?2:1,e=t===1?"rcp1On":"rcp2On";this.data[e]=!this.data[e],this.logEvent(this.data[e]?"OPER":"WARN",`RCP-${t}`,`Reactor Coolant Pump ${t} ${this.data[e]?"STARTED":"TRIPPED"}.`)},setPzrHeaterMode(n){n!=="AUTO"&&n!=="ON"&&n!=="OFF"||(this.data.pzrHeaterMode=n,this.logEvent("OPER","PZR-HTR",`Pressurizer Backup Heaters set to ${n}.`))},setPzrSprayMode(n){n!=="AUTO"&&n!=="ON"&&n!=="OFF"||(this.data.pzrSprayMode=n,this.logEvent("OPER","PZR-SPR",`Pressurizer Spray Valve set to ${n}.`))},setLoadTarget(n){if(this.data.scramActive&&n>0)return;const t=ge(qi(n,100),0,100);this.targetPower=t/100,this.data.autoControl=!0,this.logEvent("OPER","LOAD",`Plant Load Demand target set to ${Math.round(t)}%.`)},toggleBreaker52G(){return this.data.scramActive&&!this.data.gridBreakerClosed?(this.logEvent("WARN","52G","Breaker 52G close blocked while Reactor Trip is active."),!1):(this.data.gridBreakerClosed=!this.data.gridBreakerClosed,this.logEvent(this.data.gridBreakerClosed?"OPER":"WARN","52G",`Main Generator Breaker 52G ${this.data.gridBreakerClosed?"CLOSED (Synchronized)":"OPENED (Load Shed)"}.`),!0)},toggleMfp(n){const t=n===2?2:1,e=t===1?"mfp1On":"mfp2On";this.data[e]=!this.data[e],this.logEvent(this.data[e]?"OPER":"WARN",`MFP-${t}`,`Main Feedwater Pump ${t} ${this.data[e]?"STARTED":"STOPPED"}.`)},toggleCwp(n){const t=n===2?2:1,e=t===1?"cwp1On":"cwp2On";this.data[e]=!this.data[e],this.logEvent(this.data[e]?"OPER":"WARN",`CWP-${t}`,`Circulating Water Pump ${t} ${this.data[e]?"STARTED":"STOPPED"}.`)},toggleMakeup(){this.data.makeupValveOpen=!this.data.makeupValveOpen,this.logEvent("OPER","CWT-MU",`Cooling Basin Makeup Valve ${this.data.makeupValveOpen?"OPENED":"CLOSED"}.`)},toggleContainmentSpray(n){n==="AUTO"||n==="ON"||n==="OFF"?this.data.containmentSprayMode=n:this.data.containmentSprayMode=this.data.containmentSprayMode==="ON"?"AUTO":"ON",this.data.containmentSprayOn=this.data.containmentSprayMode==="ON",this.logEvent("OPER","CS-SPR",`Containment Spray set to ${this.data.containmentSprayMode}.`)},toggleContainmentIsolation(){this.data.containmentIsolated=!this.data.containmentIsolated,this.logEvent(this.data.containmentIsolated?"WARN":"OPER","CNMT-ISO",`Containment Isolation Valves ${this.data.containmentIsolated?"ISOLATED (CLOSED)":"NORMAL (OPEN)"}.`)},toggleEdg(n){const t=n==="B"||n===2?"edgBStatus":"edgAStatus",e=t==="edgAStatus"?"EDG-A":"EDG-B";this.data[t]=this.data[t]==="RUNNING"?"STANDBY":"RUNNING",this.logEvent("OPER",e,`Emergency Diesel Generator ${e} switched to ${this.data[t]}.`)},runDrill(n){this.data.scenarioId=n,n==="normal"?(this.data.scramActive=!1,this.data.rcp1On=!0,this.data.rcp2On=!0,this.data.rcp1Rpm=1485,this.data.rcp2Rpm=1485,this.data.mfp1On=!0,this.data.mfp2On=!0,this.data.cwp1On=!0,this.data.cwp2On=!0,this.data.makeupValveOpen=!0,this.data.pzrHeaterMode="AUTO",this.data.pzrSprayMode="AUTO",this.data.containmentSprayMode="AUTO",this.data.containmentSprayOn=!1,this.data.containmentIsolated=!1,this.data.containmentPressureKPa=101.3,this.data.containmentTempC=28.5,this.data.containmentHumidityPct=44,this.data.containmentRadMSvH=.002,this.data.edgAStatus="STANDBY",this.data.edgBStatus="STANDBY",this.data.gridBreakerClosed=!0,this.data.autoControl=!0,this.targetPower=1,this.data.powerFraction=1,this.data.thermalPowerMW=3100,this.data.rodBankSteps=201,this.data.turbineRpm=1500,this.data.neutronFluxPct=100,this.step(0,!1),this.logEvent("OPER","DRILL","Scenario: 100% Steady Base-Load Operation restored.")):n==="load-follow"?(this.data.scramActive=!1,this.data.rcp1On=!0,this.data.rcp2On=!0,this.data.gridBreakerClosed=!0,this.data.autoControl=!0,this.targetPower=.65,this.logEvent("OPER","DRILL","Scenario: Grid Load-Follow maneuver ramping to 65%.")):n==="rcp-trip"?(this.data.scramActive=!1,this.data.rcp1On=!0,this.data.rcp2On=!1,this.data.gridBreakerClosed=!0,this.data.autoControl=!0,this.targetPower=.85,this.logEvent("WARN","DRILL","Fault Drill: Single RCP-2 Pump Trip injected (asymmetric loop coastdown).")):n==="load-reject"?(this.data.scramActive=!1,this.data.rcp1On=!0,this.data.rcp2On=!0,this.data.gridBreakerClosed=!1,this.data.autoControl=!0,this.targetPower=.35,this.logEvent("WARN","DRILL","Fault Drill: 52G Breaker Load Rejection (turbine overspeed transient).")):n==="cnmt-drill"?(this.cnmtDrillElapsed=0,this.data.containmentIsolated=!0,this.data.containmentPressureKPa=128.5,this.data.containmentTempC=52,this.data.containmentHumidityPct=86,this.data.containmentRadMSvH=.14,this.data.containmentSprayMode="ON",this.data.containmentSprayOn=!0,this.logEvent("CRIT","DRILL","Safety Drill: Containment Isolation & Spray Actuation initiated.")):n==="scram"&&this.scram("Emergency Drill: Automatic Reactor SCRAM Initiated")},acknowledgeAlarms(){let n=0;for(const t of Object.keys(this.alarms))this.alarms[t].ack||(this.alarms[t].ack=!0,n++);return n>0&&this.logEvent("OPER","ALM",`Operator acknowledged ${n} annunciator window(s).`),n},setPowerPercent(n){this.setLoadTarget(n)},setAutoControl(n){this.toggleAuto(n)},stepRods(n){this.moveRods(n)},triggerScram(n){this.scram(n)},resetScram(){this.resetTrip()},toggleGridBreaker(){return this.toggleBreaker52G()},applyScenario(n){this.runDrill(n)},ackAllAlarms(){return this.acknowledgeAlarms()},_updateAlarms(){const n=this.data,t={RX_TRIP:n.scramActive,PZR_PRESS:n.primaryPressureMPa<14.8||n.primaryPressureMPa>16.05,SUBCOOL:n.subcoolingMarginC<12,RCP1_TRIP:!n.rcp1On,RCP2_TRIP:!n.rcp2On,CORE_DT:n.coreDeltaTC>39,PZR_LVL:n.pzrLevelPct<30||n.pzrLevelPct>75,GEN_52G:!n.gridBreakerClosed&&!n.scramActive,CNMT_PRESS:n.containmentPressureKPa>110,RMS_RAD:n.containmentRadMSvH>.05};for(const e of Object.keys(t)){const i=this.alarms[e],a=!!t[e];a&&!i.active?(i.active=!0,i.ack=!1,this.logEvent(i.sev==="crit"?"CRIT":"WARN",i.code,`ALARM ASSERTED: ${i.label}`)):!a&&i.active&&(i.active=!1,i.ack=!0,this.logEvent("INFO",i.code,`ALARM CLEARED: ${i.label}`))}},step(n,t=!0){const e=ge(qi(n,.016),0,.25),i=this.data;t&&(i.simTime+=e);const a=(P,L,I,F,X,z)=>{const K=L?I:0;if(!t)return P;const G=L?F:P>I*.3?X:z;return P<K?Math.min(K,P+e*G):P>K?Math.max(K,P-e*G):P};i.rcp1Rpm=Math.round(a(i.rcp1Rpm,i.rcp1On,1485,420,155,65)),i.rcp2Rpm=Math.round(a(i.rcp2Rpm,i.rcp2On,1485,420,155,65)),i.loop1FlowPct=Math.round(i.rcp1Rpm/1485*100),i.loop2FlowPct=Math.round(i.rcp2Rpm/1485*100);const s=(i.rcp1Rpm+i.rcp2Rpm)/2970;!i.rcp1On&&!i.rcp2On&&i.powerFraction>.22&&!i.scramActive&&t&&this.scram("RPCS AUTO-TRIP: Low Primary Coolant Flow (2/2 RCP Stop)");let r=i.powerFraction;if(i.scramActive){t&&(this.scramElapsed+=e),i.rodBankSteps>0&&(i.rodBankSteps=Math.max(0,i.rodBankSteps-e*165));const P=.032*Math.exp(-this.scramElapsed*.035)+.008;r=r+(P-r)*Math.min(1,e*1.1);const L=Math.max(.4,P*100);i.neutronFluxPct=+(i.neutronFluxPct+(L-i.neutronFluxPct)*Math.min(1,e*4.5)).toFixed(1),i.reactivityPcm=+(-3850*Math.exp(-this.scramElapsed*.05)-650).toFixed(0),i.reactorPeriodSec=-18.5}else{if(i.autoControl){const I=28+200*this.targetPower,F=I-i.rodBankSteps;i.rodBankSteps+=F*Math.min(1,e*2.4),Math.abs(F)<.2&&(i.rodBankSteps=I)}const P=s<.72?Math.min(this.targetPower,Math.max(.45,s+.22)):this.targetPower,L=P-r;r+=L*Math.min(1,e*1.4),Math.abs(L)<5e-4&&(r=P),i.neutronFluxPct=+Math.max(.2,r*100+Math.sin(i.simTime*2.1)*.14).toFixed(1),i.reactivityPcm=+(Math.abs(L)>.004?ge(L*620,-450,450):Math.sin(i.simTime*.9)*1.4).toFixed(1),i.reactorPeriodSec=Math.abs(i.reactivityPcm)>12?ge(+(2800/i.reactivityPcm).toFixed(1),-999.9,999.9):999.9}i.powerFraction=ge(r,0,1.05);const o=Math.round(i.rodBankSteps);i.controlRodInsertionPct=Math.round(100-o/228*100),i.scramActive?i.plantMode="REACTOR TRIP • SCRAM":i.containmentPressureKPa>110?i.plantMode="EMERGENCY • CNMT ISOLATED":!i.rcp1On||!i.rcp2On?i.plantMode="ABNORMAL • LOOP COASTDOWN":i.gridBreakerClosed?r<.04?i.plantMode="MODE 3 • HOT STANDBY":r<.25?i.plantMode="MODE 2 • STARTUP":i.plantMode="MODE 1 • POWER OP":i.plantMode="ABNORMAL • 52G LOAD REJECT";const l=Math.sin(i.simTime*1.7)*.0015,c=Math.max(.08,s);i.thermalPowerMW=Math.round(3100*r),i.primaryFlowKgS=Math.round(t?17500*c:0);const d=34*Math.max(.03,r)/Math.pow(Math.max(.24,s),.72);i.coreDeltaTC=+d.toFixed(1);const h=286+23*r+(!i.gridBreakerClosed&&r>.12?6.5:0);i.primaryHotTempC=+(h+d*.5+l*20).toFixed(1),i.primaryColdTempC=+(h-d*.5+l*15).toFixed(1),i.fuelCenterlineTempC=+(h+876*Math.max(.02,r)/Math.pow(c,.22)).toFixed(1);let p=15.2+.3*r+(!i.gridBreakerClosed&&!i.scramActive?.55:0);i.pzrHeaterMode==="ON"?p+=.95:i.pzrHeaterMode==="OFF"&&(p-=.85),i.pzrSprayMode==="ON"?p-=1.15:i.pzrSprayMode==="OFF"&&(p+=.65),i.scramActive&&(p=15.05),p=ge(p,12.8,16.8),i.primaryPressureMPa=+(i.primaryPressureMPa+(p-i.primaryPressureMPa)*Math.min(1,e*.45)).toFixed(2),i.pzrHeaterMode==="ON"?i.pzrHeaterKw=1800:i.pzrHeaterMode==="OFF"?i.pzrHeaterKw=0:i.pzrHeaterKw=Math.round(ge(240+(15.48-i.primaryPressureMPa)*2600,80,1800)),i.pzrSprayMode==="ON"?i.pzrSprayPct=100:i.pzrSprayMode==="OFF"?i.pzrSprayPct=0:i.pzrSprayPct=Math.round(ge(6+(i.primaryPressureMPa-15.5)*180,0,100)),i.tSatPrimaryC=+(100+244.8*Math.pow(i.primaryPressureMPa/15.5,.215)).toFixed(1),i.subcoolingMarginC=+(i.tSatPrimaryC-i.primaryHotTempC).toFixed(1),i.pzrLevelPct=+(26+32*r+Math.sin(i.simTime*.42)*.25).toFixed(1),i.autoControl&&(i.boronPpm=Math.round(920-470*Math.min(1,r))),i.dnbrEstimate=+ge(2.18*Math.pow(Math.max(.28,s),.65)*(i.primaryPressureMPa/15.5)/Math.max(.32,r),1.08,4.8).toFixed(2),i.mfp1Rpm=Math.round(a(i.mfp1Rpm,i.mfp1On,4950,1400,620,250)),i.mfp2Rpm=Math.round(a(i.mfp2Rpm,i.mfp2On,4950,1400,620,250));const u=(i.mfp1Rpm+i.mfp2Rpm)/9900;i.steamPressureMPa=+(5.5+1.3*r+(!i.gridBreakerClosed&&!i.scramActive?.52:0)).toFixed(2),i.steamTempC=+(270+15*r).toFixed(1),i.steamValvePct=Math.round(i.scramActive?0:i.gridBreakerClosed?8+92*r:14),i.steamFlowKgS=Math.round(1720*r*(i.gridBreakerClosed?1:.14)),i.msrReheatTempC=+(i.steamTempC-18+Math.sin(i.simTime*.5)*.2).toFixed(1),i.feedwaterTempC=+(140+87*r).toFixed(1),i.feedwaterFlowKgS=Math.round(i.steamFlowKgS*ge(u*1.04,0,1.08)),i.feedPumpPressureMPa=+(i.steamPressureMPa+.65*u).toFixed(2);const m=50+2*r-(1-u)*18;i.sg1LevelPct=+ge(i.sg1LevelPct+(m-i.sg1LevelPct)*Math.min(1,e*.35)+Math.sin(i.simTime*.6)*.08,12,85).toFixed(1),i.sg2LevelPct=+ge(i.sg2LevelPct+(m-i.sg2LevelPct)*Math.min(1,e*.35)-Math.sin(i.simTime*.6)*.08,12,85).toFixed(1);let v=0;i.scramActive||(!i.gridBreakerClosed&&r>.08?v=1585:r>.02&&(v=1500*Math.min(1,.35+.65*Math.pow(r,.45))));const g=v>i.turbineRpm?320:i.scramActive?190:120;t&&(i.turbineRpm<v?i.turbineRpm=Math.min(v,i.turbineRpm+e*g):i.turbineRpm>v&&(i.turbineRpm=Math.max(v,i.turbineRpm-e*g))),i.turbineRpm=Math.round(i.turbineRpm),i.generatorFreqHz=+(i.turbineRpm/30).toFixed(2),i.turbineVibUm=Math.round(16+i.turbineRpm/1500*10+(i.turbineRpm>850&&i.turbineRpm<1180?18:0)+(i.turbineRpm>1545?14:0));const f=(i.cwp1On?.5:0)+(i.cwp2On?.5:0),_=Math.max(.08,f),M=(1-_)*4.2;i.condenserPressureKPa=+(3.5+1.5*r+M).toFixed(1),i.condenserTempC=+(26.5+6.5*r+M*1.9).toFixed(1),i.turbineIsoEffPct=+ge(88.4-M*.9-(1-r)*2.4,72,90).toFixed(1);const x=i.gridBreakerClosed&&!i.scramActive&&i.turbineRpm>1100,C=ge(1-(i.condenserPressureKPa-5)*.012,.88,1.02);i.electricalPowerMW=x?Math.round(1050*Math.pow(r,1.04)*Math.min(1,i.turbineRpm/1500)*C):0,i.heatRejectedMW=Math.max(35,i.thermalPowerMW-i.electricalPowerMW),i.coolingInletTempC=+(22+Math.sin(i.simTime*.15)*.15).toFixed(1),i.coolingFlowM3S=+(48*_*(.35+.65*ge(i.heatRejectedMW/2050,.2,1.15))).toFixed(1);const y=10*ge(i.heatRejectedMW/2050,.05,1.25)/Math.max(.32,_);if(i.towerRangeC=+ge(y,.5,22).toFixed(1),i.coolingOutletTempC=+(i.coolingInletTempC+i.towerRangeC).toFixed(1),i.towerApproachC=+(3.8+.4*r+(1-_)*1.6).toFixed(1),i.evaporationM3S=+(i.heatRejectedMW/2380).toFixed(2),i.makeupM3S=i.makeupValveOpen?+Math.max(0,i.evaporationM3S+(82.5-i.basinLevelPct)*.05).toFixed(2):0,t&&(i.basinLevelPct=+ge(i.basinLevelPct+(i.makeupM3S-i.evaporationM3S)*e*.35,15,98).toFixed(1)),i.containmentSprayMode==="AUTO"?i.containmentSprayOn=i.containmentPressureKPa>118:i.containmentSprayOn=i.containmentSprayMode==="ON",i.scenarioId==="cnmt-drill"){t&&(this.cnmtDrillElapsed+=e);const P=i.containmentSprayOn?105.5:134,L=i.containmentSprayOn?32:54,I=i.containmentSprayOn?.015:.16;i.containmentPressureKPa=+(i.containmentPressureKPa+(P-i.containmentPressureKPa)*Math.min(1,e*.28)).toFixed(1),i.containmentTempC=+(i.containmentTempC+(L-i.containmentTempC)*Math.min(1,e*.25)).toFixed(1),i.containmentHumidityPct=+ge(i.containmentHumidityPct+((i.containmentSprayOn?94:84)-i.containmentHumidityPct)*Math.min(1,e*.3),35,99).toFixed(1),i.containmentRadMSvH=+ge(i.containmentRadMSvH+(I-i.containmentRadMSvH)*Math.min(1,e*.35),.002,.5).toFixed(3)}else{const P=i.containmentSprayOn?100.2:101.3+Math.sin(i.simTime*.3)*.1,L=27+1.5*r,I=i.containmentSprayOn?88:44+Math.sin(i.simTime*.25)*.5;i.containmentPressureKPa=+(i.containmentPressureKPa+(P-i.containmentPressureKPa)*Math.min(1,e*.6)).toFixed(1),i.containmentTempC=+(i.containmentTempC+(L-i.containmentTempC)*Math.min(1,e*.5)).toFixed(1),i.containmentHumidityPct=+(i.containmentHumidityPct+(I-i.containmentHumidityPct)*Math.min(1,e*.4)).toFixed(1),i.containmentRadMSvH=+(.002+4e-4*r).toFixed(3)}i.containmentSprayOn&&t?i.rwstLevelPct=+ge(i.rwstLevelPct-e*.08,25,98).toFixed(1):t&&i.rwstLevelPct<96.5&&(i.rwstLevelPct=+ge(i.rwstLevelPct+e*.2,25,96.5).toFixed(1)),i.eccsAccumMPa=+(4.2+Math.sin(i.simTime*.2)*.01).toFixed(2);const T=58-i.pzrLevelPct;i.chargingFlowKgS=+ge(5.2+T*.14,1.5,11.5).toFixed(1),i.letdownFlowKgS=+ge(5.2-T*.08,2,9.5).toFixed(1),i.vctLevelPct=+ge(62+Math.sin(i.simTime*.31)*1.2,20,92).toFixed(1),i.sfpFlowKgS=+(110+Math.sin(i.simTime*.4)*.6).toFixed(1),i.sfpTempC=+(31.4+Math.sin(i.simTime*.22)*.2).toFixed(1),i.sfpLevelPct=98.2,!i.gridBreakerClosed&&i.scramActive&&i.edgAStatus==="STANDBY"&&(i.edgAStatus="RUNNING");const A=i.rcp1Rpm/1485*6.5+i.rcp2Rpm/1485*6.5,b=i.mfp1Rpm/4950*6+i.mfp2Rpm/4950*6,S=(i.cwp1On?4.5:0)+(i.cwp2On?4.5:0);i.auxLoadMW=+(14+A+b+S).toFixed(1),i.netElectricalMW=i.electricalPowerMW>i.auxLoadMW?+(i.electricalPowerMW-i.auxLoadMW).toFixed(1):0,i.genMVA=Math.round(i.electricalPowerMW/.95),i.genMvar=Math.round(i.genMVA*.312),i.statorCurrentKA=+(i.genMVA/(1.732*25)).toFixed(1),i.gridVoltageKV=i.gridBreakerClosed?+(400+Math.sin(i.simTime*.7)*.4).toFixed(1):0,i.thermalEffPct=i.thermalPowerMW>40&&i.electricalPowerMW>0?+(i.electricalPowerMW/i.thermalPowerMW*100).toFixed(1):0,i.netEfficiencyPct=i.thermalPowerMW>40&&i.netElectricalMW>0?+(i.netElectricalMW/i.thermalPowerMW*100).toFixed(1):0,i.heatRateKJ=i.netEfficiencyPct>1?Math.round(3600/(i.netEfficiencyPct/100)):0,i.capacityFactorPct=+ge(i.netElectricalMW/1002*100,0,105).toFixed(1),i.availabilityPct=i.scramActive?0:100,t&&(i.cumulativeMWh=+(i.cumulativeMWh+i.netElectricalMW*e/3600).toFixed(2)),this._updateAlarms(),t&&i.simTime-this.lastSampleTime>=.5&&(this.lastSampleTime=i.simTime,this.history.push({t:+i.simTime.toFixed(1),thMW:i.thermalPowerMW,elMW:i.electricalPowerMW,netMW:i.netElectricalMW,rodPct:+(100-i.controlRodInsertionPct).toFixed(1),fluxPct:i.neutronFluxPct,tHot:i.primaryHotTempC,tCold:i.primaryColdTempC,pPrim:i.primaryPressureMPa,pSteam:i.steamPressureMPa,pzrLvl:i.pzrLevelPct,effPct:i.netEfficiencyPct,condKPa:i.condenserPressureKPa,coolOutC:i.coolingOutletTempC,cnmtKPa:i.containmentPressureKPa}),this.history.length>180&&this.history.shift())}},Aa={primary:{label:"Primary Circuit",hex:"#d64527",badgeBg:"badge-primary"},secondary:{label:"Secondary Circuit",hex:"#d9941e",badgeBg:"badge-secondary"},cooling:{label:"Cooling Circuit",hex:"#2e78b8",badgeBg:"badge-cooling"},structural:{label:"Plant Structure",hex:"#64748b",badgeBg:"badge-structural"},electrical:{label:"Electrical System",hex:"#10b981",badgeBg:"badge-electrical"},safety:{label:"Containment & Safety",hex:"#e11d48",badgeBg:"badge-safety"},auxiliary:{label:"Auxiliary & CVCS",hex:"#8b5cf6",badgeBg:"badge-auxiliary"}},Rs=[{id:"plant",name:"1. Nuclear Power Plant",shortName:"Complete Plant",code:"PWR-00"},{id:"reactor-building",name:"2. Reactor Building",shortName:"Reactor Building",code:"PWR-01"},{id:"reactor",name:"3. Reactor Pressure Vessel",shortName:"Reactor",code:"PWR-02"},{id:"fuel-assembly",name:"4. Fuel Assembly",shortName:"Fuel Assembly",code:"PWR-03"},{id:"steam-generator",name:"5. Steam Generator",shortName:"Steam Generator",code:"PWR-04"},{id:"pressurizer",name:"6. Pressurizer",shortName:"Pressurizer",code:"PWR-05"},{id:"rcp",name:"7. Reactor Coolant Pump",shortName:"Coolant Pump",code:"PWR-06"},{id:"turbine-hall",name:"8. Turbine Hall",shortName:"Turbine Hall",code:"PWR-07"},{id:"steam-turbine",name:"9. Steam Turbine",shortName:"Steam Turbine",code:"PWR-08"},{id:"generator",name:"10. Electric Generator",shortName:"Generator",code:"PWR-09"},{id:"msr",name:"11. Moisture Separator Reheater",shortName:"MSR",code:"PWR-10"},{id:"cooling-tower",name:"12. Cooling Tower",shortName:"Cooling Tower",code:"PWR-11"}],ys={plant:{title:"PWR Nuclear Power Plant",shortLabel:"PWR Plant",code:"PWR-00",system:"structural",sceneId:"plant",beginner:{purpose:"Converts energy released by controlled nuclear fission into reliable, carbon-free electricity using three separate water/steam loops.",principle:"Hot pressurized water heated in the reactor transfers heat to a second loop to make steam. That steam spins a turbine-generator, and a third cooling loop condenses the steam back into water.",context:"Keeping the three loops physically separated ensures that water touching the nuclear fuel stays safely sealed inside the heavily reinforced Reactor Building."},technical:{purpose:"Three-circuit Pressurized Water Reactor (PWR) thermal power station designed to generate 1,050 MWe gross (1,002 MWe net) from 3,100 MWth core thermal power.",principle:"Operates on a closed pressurized liquid primary loop (15.5 MPa), a Rankine-cycle secondary steam loop with moisture separation & reheat (6.8 MPa), and an evaporative tertiary cooling circuit.",context:"Defense-in-depth containment separates the Nuclear Steam Supply System (NSSS) inside prestressed containment from the Turbine Island, Auxiliary systems, and 400 kV Switchyard."},elements:["Reactor Containment Building housing the NSSS","Turbine Hall containing HP/LP turbines, MSR, condenser & generator","Hyperbolic natural-draft Cooling Tower & circulation basin","Auxiliary / Fuel Handling Building & 400 kV main step-up switchyard"],connections:["reactor-building","turbine-hall","cooling-tower","auxiliary","switchyard"],getStatusText:n=>`${n.thermalPowerMW} MWth • ${n.netElectricalMW.toFixed(0)} MWe`,getParams:n=>[["Thermal Power",`${n.thermalPowerMW} MWth`],["Net Electric",`${n.netElectricalMW.toFixed(1)} MWe`],["Primary Pressure",`${n.primaryPressureMPa.toFixed(2)} MPa`],["Net Efficiency",`${n.netEfficiencyPct.toFixed(1)}%`]]},"reactor-building":{title:"Reactor Containment Building",shortLabel:"Containment",code:"PWR-01",system:"safety",sceneId:"reactor-building",beginner:{purpose:"A massive steel-lined concrete dome that completely encloses the reactor and primary loop to protect both people and the environment.",principle:"Thick reinforced concrete walls absorb radiation and resist extreme outside forces, while an airtight steel liner prevents radioactive steam from escaping.",context:"Houses the reactor vessel, steam generators, pressurizer, coolant pumps, containment spray headers, and rotating polar crane."},technical:{purpose:"Final fission-product barrier engineered to withstand internal design-basis LOCA overpressure (0.45 MPa), seismic loads, and external hazards.",principle:"Prestressed cylindrical concrete shell with hemispherical dome, airtight welded carbon-steel liner, biological shield walls, containment spray system, and double-isolated penetrations.",context:"Maintains slight sub-atmospheric or nominal 101.3 kPa pressure with continuous radiation and atmospheric monitoring."},elements:["Prestressed reinforced concrete cylindrical shell & hemispherical dome","Airtight internal steel containment liner & biological shield wall","360° rotating Polar Overhead Crane on ring girder","Containment spray headers, ECCS accumulators & isolation valves"],connections:["reactor","steam-generator","pressurizer","rcp","auxiliary"],getStatusText:n=>`${n.containmentPressureKPa.toFixed(1)} kPa • ${n.containmentTempC.toFixed(1)}°C`,getParams:n=>[["Cnmt Pressure",`${n.containmentPressureKPa.toFixed(1)} kPa`],["Cnmt Temp",`${n.containmentTempC.toFixed(1)} °C`],["Area Radiation",`${n.containmentRadMSvH.toFixed(3)} mSv/h`],["Spray / Isol",`${n.containmentSprayOn?"SPRAY ON":"STBY"} / ${n.containmentIsolated?"ISO":"OPEN"}`]]},reactor:{title:"Reactor Pressure Vessel (RPV)",shortLabel:"RPV Core",code:"PWR-02",system:"primary",sceneId:"reactor",beginner:{purpose:"The heavy steel tank at the heart of the plant where uranium fuel heats water through controlled nuclear fission.",principle:"Cold pressurized water enters near the top, flows down along the vessel wall, then rises through the nuclear fuel core where it absorbs heat before exiting to the steam generators.",context:"Control rods move up and down from the top lid to regulate the nuclear chain reaction or rapidly shut down the reactor (SCRAM)."},technical:{purpose:"High-integrity forged low-alloy steel pressure boundary housing the nuclear core, core barrel, and control rod drive mechanisms at 15.5 MPa.",principle:"Subcooled borated light water serves as both moderator and coolant through the annular downcomer, lower plenum, and upward across 17x17 fuel assemblies.",context:"Clad internally with austenitic stainless steel; maintains positive subcooling margin and high DNBR thermal limit margin."},elements:["Forged steel cylindrical shell & hemispherical lower head (~220 mm thick)","Removable bolted upper closure head with CRDM housings","Core barrel, thermal shield & upper/lower core support plates","Fuel assembly lattice & movable control rod clusters"],connections:["fuel-assembly","steam-generator","rcp","pressurizer"],getStatusText:n=>`${n.primaryHotTempC.toFixed(1)}°C • ${n.thermalPowerMW} MWth`,getParams:n=>[["Thermal Output",`${n.thermalPowerMW} MWth`],["Hot / Cold Leg",`${n.primaryHotTempC.toFixed(1)}°C / ${n.primaryColdTempC.toFixed(1)}°C`],["Fuel Centerline",`${n.fuelCenterlineTempC.toFixed(0)} °C`],["Min DNBR",`${n.dnbrEstimate.toFixed(2)}`]]},"fuel-assembly":{title:"PWR Fuel Assembly",shortLabel:"Fuel Core",code:"PWR-03",system:"primary",sceneId:"fuel-assembly",beginner:{purpose:"Holds slender metal tubes packed with uranium dioxide ceramic pellets that produce heat inside the reactor core.",principle:"Water flows upward through channels between the fuel rods, carrying away heat as uranium atoms split. Control rods slide into guide tubes to absorb neutrons.",context:"A full PWR core contains 157 to 193 of these square assemblies arranged inside the reactor core barrel."},technical:{purpose:"Precision 17×17 rod lattice maintaining exact fuel-to-moderator geometry, heat transfer clearance, and guide paths for Rod Cluster Control Assemblies (RCCAs).",principle:"Sintered UO2 pellets (3–5% U-235) inside Zircaloy cladding pressurized with helium; mixing-vane spacer grids enhance convective heat transfer and DNBR margin.",context:"Acts as the primary fission-product barriers (ceramic pellet matrix and leak-tight Zircaloy cladding)."},elements:["Zirconium-alloy fuel cladding rods containing UO2 ceramic pellets","Inconel / Zircaloy spacer grids with flow-mixing vanes","Top & bottom stainless-steel tie nozzles with hold-down springs","Control rod guide thimbles & movable neutron-absorber spider (RCCA)"],connections:["reactor"],getStatusText:n=>`${n.neutronFluxPct.toFixed(1)}% Flux • ${n.fuelCenterlineTempC.toFixed(0)}°C`,getParams:n=>[["Neutron Flux",`${n.neutronFluxPct.toFixed(1)} %`],["Rod Insertion",`${n.controlRodInsertionPct}% (${Math.round(n.rodBankSteps)} stp)`],["Fuel Centerline",`${n.fuelCenterlineTempC.toFixed(0)} °C`],["Subcooling",`${n.subcoolingMarginC.toFixed(1)} °C`]]},"steam-generator":{title:"Vertical U-Tube Steam Generator",shortLabel:"Steam Gen",code:"PWR-04",system:"primary",sceneId:"steam-generator",beginner:{purpose:"Acts as a giant heat exchanger that boils clean secondary water into high-pressure steam using heat from the primary reactor water.",principle:"Hot pressurized reactor water flows through thousands of inverted U-shaped metal tubes while clean water boils on the outside without mixing.",context:"Forms the vital boundary between the radioactive primary circuit and the clean secondary turbine steam circuit."},technical:{purpose:"Shell-and-tube vertical inverted U-tube heat exchanger transferring ~1,550 MWth per unit from primary subcooled water to saturated secondary steam.",principle:"Primary fluid traverses Alloy-690 U-tubes; secondary feedwater boils across the bundle and passes through swirl-vane separators and chevron dryers (>99.75% steam quality).",context:"Delivers main steam to the HP turbine while returning cooled primary water to the Reactor Coolant Pumps."},elements:["Divided hemispherical primary channel head & forged tubesheet","Thousands of corrosion-resistant Alloy-690 inverted U-tubes","Secondary shell wrapper & annular feedwater distribution ring","Primary swirl-vane moisture separators & secondary chevron dryers"],connections:["reactor","rcp","steam-turbine","pressurizer"],getStatusText:n=>`${n.steamPressureMPa.toFixed(2)} MPa • ${n.steamTempC.toFixed(0)}°C`,getParams:n=>[["Primary In / Out",`${n.primaryHotTempC.toFixed(1)}°C → ${n.primaryColdTempC.toFixed(1)}°C`],["Steam Pressure",`${n.steamPressureMPa.toFixed(2)} MPa`],["Steam Flow",`${n.steamFlowKgS} kg/s`],["SG-1 / SG-2 Lvl",`${n.sg1LevelPct.toFixed(1)}% / ${n.sg2LevelPct.toFixed(1)}%`]]},pressurizer:{title:"Pressurizer",shortLabel:"Pressurizer",code:"PWR-05",system:"primary",sceneId:"pressurizer",beginner:{purpose:"Keeps the primary reactor water under very high pressure so it stays liquid and never boils, even above 320°C.",principle:"Partly filled with water and topped with steam. Electric heaters boil water to raise pressure, while cool spray water condenses steam to lower pressure.",context:"Connected to a primary hot leg via the surge line to absorb coolant expansion and contraction."},technical:{purpose:"Primary coolant pressure control and surge volume vessel maintaining system pressure at 15.5 MPa above core saturation pressure.",principle:"Maintains saturated water-steam equilibrium; proportional and backup immersion heaters increase pressure while cold-leg spray nozzles condense steam.",context:"Maintains core subcooling margin and prevents RCP cavitation."},elements:["Vertical forged steel pressure vessel with surge line nozzle","Bottom bank of proportional & backup electric immersion heaters","Saturated water/steam interface cushion","Top cold-leg spray nozzle & PORV/safety relief valve manifold"],connections:["reactor","steam-generator","rcp"],getStatusText:n=>`${n.primaryPressureMPa.toFixed(2)} MPa • ${n.pzrLevelPct.toFixed(0)}%`,getParams:n=>[["RCS Pressure",`${n.primaryPressureMPa.toFixed(2)} MPa`],["PZR Level",`${n.pzrLevelPct.toFixed(1)} %`],["Heaters",`${n.pzrHeaterKw} kW (${n.pzrHeaterMode})`],["Spray Valve",`${n.pzrSprayPct}% (${n.pzrSprayMode})`]]},rcp:{title:"Reactor Coolant Pump (RCP)",shortLabel:"RCP Pumps",code:"PWR-06",system:"primary",sceneId:"rcp",beginner:{purpose:"A powerful vertical water pump that continuously pushes pressurized coolant around the primary loop from the steam generator back into the reactor.",principle:"A large electric motor spins a shaft connected to a heavy impeller wheel, forcing high-flow water through the cold-leg pipes.",context:"Includes a heavy flywheel so that even if electrical power is lost, the pump coasts down smoothly to maintain core cooling."},technical:{purpose:"Vertical, single-stage centrifugal shaft-seal pump providing 17,500 kg/s total forced primary circulation against loop hydraulic resistance.",principle:"Top induction motor (~6.5 MW) drives an anti-reverse flywheel and shaft through a three-stage mechanical seal assembly into a cast stainless-steel volute.",context:"Positioned in the cold leg to maximize Net Positive Suction Head (NPSH)."},elements:["Upper vertical induction motor with cooling shroud & flywheel","Three-stage mechanical shaft seal & thermal barrier heat exchanger","Forged pump shaft & radial-flow mixed impeller","Cast stainless-steel volute casing with bottom suction & side discharge"],connections:["steam-generator","reactor","pressurizer"],getStatusText:n=>`${n.primaryFlowKgS} kg/s • ${n.rcp1Rpm} RPM`,getParams:n=>[["Total RCS Flow",`${n.primaryFlowKgS} kg/s`],["RCP-1 / RCP-2",`${n.rcp1Rpm} / ${n.rcp2Rpm} RPM`],["Loop-1 / Loop-2",`${n.loop1FlowPct}% / ${n.loop2FlowPct}%`],["Suction Temp",`${n.primaryColdTempC.toFixed(1)} °C`]]},"turbine-hall":{title:"Turbine Hall (Turbine Island)",shortLabel:"Turbine Hall",code:"PWR-07",system:"secondary",sceneId:"turbine-hall",beginner:{purpose:"Houses the steam turbines, generator, condenser, and feedwater pumps that convert steam energy into electricity.",principle:"Clean high-pressure steam spins the turbines and generator, condenses back into water at the bottom, and is pumped back to the steam generators.",context:"Completely separated from the reactor building; none of the water or steam inside touches the nuclear fuel."},technical:{purpose:"Conventional secondary Rankine-cycle power conversion facility housing the tandem-compound turbine-generator, twin MSRs, surface condenser, and feedwater pumps.",principle:"Steam expands through HP and LP cylinders down to deep condenser vacuum (~5 kPa) and returns via Main Feedwater Pumps (MFP-1/2).",context:"Mounted on a vibration-isolated reinforced concrete pedestal beneath an overhead bridge crane."},elements:["HP & double-flow LP steam turbines on a common shaft line","Twin horizontal Moisture Separator Reheaters (MSRs)","Hydrogen-cooled synchronous Electric Generator & Exciter","Under-slung Surface Condenser, Main Feedwater Pumps & Bridge Crane"],connections:["steam-turbine","msr","generator","cooling-tower","steam-generator"],getStatusText:n=>`${n.turbineRpm} RPM • ${n.condenserPressureKPa.toFixed(1)} kPa`,getParams:n=>[["Steam / Feed Flow",`${n.steamFlowKgS} / ${n.feedwaterFlowKgS} kg/s`],["Condenser Vacuum",`${n.condenserPressureKPa.toFixed(1)} kPa`],["MFP-1 / MFP-2",`${n.mfp1Rpm} / ${n.mfp2Rpm} RPM`],["Feed Pump Press",`${n.feedPumpPressureMPa.toFixed(2)} MPa`]]},"steam-turbine":{title:"Steam Turbine (HP & LP Stages)",shortLabel:"Turbine",code:"PWR-08",system:"secondary",sceneId:"steam-turbine",beginner:{purpose:"Extracts energy from rushing steam by pushing against thousands of curved precision blades to spin a massive central steel shaft.",principle:"High-pressure steam hits smaller HP blades first, gets dried and reheated, and then pushes giant LP blades.",context:"Directly coupled to the Electric Generator shaft spinning at 1,500 RPM for 50 Hz grid synchronization."},technical:{purpose:"Multi-stage tandem-compound reaction/impulse steam turbine converting steam enthalpy into rotational mechanical torque.",principle:"Double-flow HP cylinder balances axial thrust (6.8 → 1.0 MPa); after MSR reheat, double-flow LP cylinders expand steam down to condenser vacuum (~5 kPa).",context:"Governor admission valves regulate mass flow and prevent overspeed during load rejection."},elements:["Split cast-steel HP & LP turbine casings with governor admission valves","Forged alloy-steel central rotor shaft & bearings","Progressive bladed rotor disks (HP stages to twisted LP exhaust blades)","Crossover piping & downward exhaust hood to the surface condenser"],connections:["steam-generator","msr","generator","turbine-hall"],getStatusText:n=>`${n.turbineRpm} RPM • ${n.steamValvePct}% CV`,getParams:n=>[["Shaft Speed",`${n.turbineRpm} RPM`],["Governor Valve",`${n.steamValvePct} %`],["Bearing Vib",`${n.turbineVibUm} um`],["Isentropic Eff",`${n.turbineIsoEffPct.toFixed(1)} %`]]},generator:{title:"Synchronous Electric Generator",shortLabel:"Generator",code:"PWR-09",system:"electrical",sceneId:"generator",beginner:{purpose:"Turns the spinning mechanical motion of the steam turbine into high-voltage alternating current (AC) electricity for the power grid.",principle:"An electromagnet (the rotor) spins rapidly inside stationary copper stator coils, inducing electric current through electromagnetic induction.",context:"Pressurized hydrogen gas circulates inside the sealed stator frame to cool the copper windings."},technical:{purpose:"4-pole, 3-phase synchronous AC turbo-generator (1,105 MVA nominal rating) converting turbine shaft power into 50 Hz electricity at ~24 kV.",principle:"Brushless DC exciter energizes the 4-pole rotor field winding; rotation at 1,500 RPM induces 50 Hz voltage in water-cooled stator windings.",context:"Isolated-phase bus ducts feed the exterior step-up switchyard and 400 kV transmission grid."},elements:["Gas-tight ribbed outer stator frame with top hydrogen coolers","Laminated silicon-steel stator core & water-cooled copper end windings","Forged 4-pole electromagnetic rotor with retaining rings","Brushless rotating exciter & isolated-phase bus terminals"],connections:["steam-turbine","turbine-hall","switchyard"],getStatusText:n=>`${n.electricalPowerMW} MWe • ${n.generatorFreqHz.toFixed(2)} Hz`,getParams:n=>[["Gross / Net Power",`${n.electricalPowerMW} / ${n.netElectricalMW.toFixed(0)} MWe`],["Grid Frequency",`${n.generatorFreqHz.toFixed(2)} Hz`],["Apparent / Reactive",`${n.genMVA} MVA / ${n.genMvar} Mvar`],["Stator Current",`${n.statorCurrentKA.toFixed(1)} kA`]]},msr:{title:"Moisture Separator Reheater (MSR)",shortLabel:"MSR",code:"PWR-10",system:"secondary",sceneId:"msr",beginner:{purpose:"Removes water droplets from steam leaving the High-Pressure turbine and reheats the steam before it enters the Low-Pressure turbine.",principle:"Wet steam passes through zig-zag chevron plates that trap droplets, then flows across hot steam-filled tubes that superheat the dried steam.",context:"Protects LP turbine blades from water droplet erosion and boosts Rankine cycle efficiency."},technical:{purpose:"Horizontal combined mechanical chevron separator and two-stage shell-and-tube superheater positioned between HP exhaust and LP turbine inlets.",principle:"Wet HP exhaust (~12% moisture) passes through chevron impingement vanes (<1% moisture) and traverses extraction and live-steam reheater tube bundles.",context:"Separated moisture drains back to the regenerative feedwater heating train."},elements:["Horizontal cylindrical pressure vessel with lower wet-steam manifold","Chevron-vane moisture separator banks & bottom condensate drain","Two-stage U-tube reheater tube bundles","Top superheated steam outlet nozzles feeding LP turbines"],connections:["steam-turbine","turbine-hall","steam-generator"],getStatusText:n=>`${n.msrReheatTempC.toFixed(1)}°C Reheat`,getParams:n=>[["Reheat Temp",`${n.msrReheatTempC.toFixed(1)} °C`],["Main Steam Temp",`${n.steamTempC.toFixed(1)} °C`],["Steam Flow",`${n.steamFlowKgS} kg/s`],["Cycle Gain","+2.5% eff"]]},"cooling-tower":{title:"Hyperbolic Cooling Tower & Outfall Basin",shortLabel:"Cooling Tower",code:"PWR-11",system:"cooling",sceneId:"cooling-tower",beginner:{purpose:"Cools down warm water coming from the turbine condenser so it can be reused continuously, releasing clean water vapor into the sky.",principle:"Warm water sprays over fill packing inside the tower. Rising outside air cools the falling droplets by evaporation into the cold collection basin.",context:"The white plume is strictly pure water vapor—not smoke or radiation—and basin water continuously recirculates via CWP-1 and CWP-2."},technical:{purpose:"Natural-draft wet evaporative hyperbolic cooling tower rejecting ~2,050 MWth of condenser waste heat to the atmosphere.",principle:"Buoyancy-driven counter-flow air enters through diagonal columns across film-fill packing against sprayed warm condenser return water, returning chilled water via cold basin.",context:"Maintains condenser vacuum and basin inventory via automatic evaporation makeup control."},elements:["Thin-shell reinforced concrete hyperbolic veil & diagonal X-columns","Central riser standpipe & radial spray distribution headers","Counter-flow fill packing deck & drift eliminators","Cold-water collection basin, CWP intake & outfall discharge pipes"],connections:["turbine-hall","plant"],getStatusText:n=>`${n.coolingOutletTempC.toFixed(1)}→${n.coolingInletTempC.toFixed(1)}°C • ${n.coolingFlowM3S.toFixed(0)} m³/s`,getParams:n=>[["Heat Rejected",`${n.heatRejectedMW} MWth`],["Outfall / Return",`${n.coolingOutletTempC.toFixed(1)}°C → ${n.coolingInletTempC.toFixed(1)}°C`],["Circulating Flow",`${n.coolingFlowM3S.toFixed(1)} m³/s`],["Basin / Evap",`${n.basinLevelPct.toFixed(1)}% / ${n.evaporationM3S.toFixed(2)} m³/s`]]},auxiliary:{title:"Auxiliary, CVCS & Spent Fuel Building",shortLabel:"Aux / CVCS",code:"PWR-12",system:"auxiliary",sceneId:"plant",beginner:{purpose:"Supports reactor chemistry, coolant purification, spent fuel pool cooling, and emergency backup diesel power.",principle:"Continuously purifies and adjusts boron concentration in primary water while keeping spent fuel pools cooled and filtered.",context:"Also houses plant HVAC filtration, the 22 m exhaust stack, and redundant Emergency Diesel Generators (EDG-A and EDG-B)."},technical:{purpose:"Safety-related Nuclear Auxiliary Island housing the Chemical and Volume Control System (CVCS), Spent Fuel Pool (SFP) cooling train, HVAC/RMS stack, and Emergency Diesel Generators.",principle:"Letdown flow cools and demineralizes primary coolant before returning via positive-displacement charging pumps to regulate pressurizer inventory and soluble boron concentration.",context:"Provides Class 1E standby AC power (EDG-A/B) and maintains spent fuel pool temperature near 31.4 °C."},elements:["CVCS charging/letdown pumps & Volume Control Tank (VCT)","Boron Thermal Regeneration & boric acid makeup tanks","Spent Fuel Pool cooling heat exchangers & filtration train","Safety HVAC unit, 22 m monitored ventilation stack & EDG-A/B bays"],connections:["reactor-building","reactor","pressurizer"],getStatusText:n=>`${n.boronPpm} ppm B • SFP ${n.sfpTempC.toFixed(1)}°C`,getParams:n=>[["Charging / Letdown",`${n.chargingFlowKgS.toFixed(1)} / ${n.letdownFlowKgS.toFixed(1)} kg/s`],["RCS Boron / VCT",`${n.boronPpm} ppm / ${n.vctLevelPct.toFixed(0)}%`],["SFP Temp / Level",`${n.sfpTempC.toFixed(1)}°C / ${n.sfpLevelPct.toFixed(1)}%`],["EDG-A / EDG-B",`${n.edgAStatus} / ${n.edgBStatus}`]]},switchyard:{title:"Main Step-Up Transformer & 400 kV Switchyard",shortLabel:"Switchyard",code:"PWR-13",system:"electrical",sceneId:"plant",beginner:{purpose:"Steps up electricity from the generator to ultra-high voltage so it can travel long distances across the power grid efficiently.",principle:"Large oil-cooled step-up transformers boost 24 kV generator power to 400 kV and feed overhead transmission pylons via circuit breaker 52G.",context:"Breaker 52G protects both the generator and transmission grid by isolating faults within milliseconds."},technical:{purpose:"Exterior Generator Step-Up (GSU) transformer bank (24 kV → 400 kV), HV porcelain bushings, isolated-phase bus ducts, and 400 kV transmission take-off bay.",principle:"Three-phase oil-immersed forced-air/oil-cooled (OFAF) transformer bank stepped up via 52G synchronizing breaker onto the 400 kV transmission grid.",context:"Supplies station unit auxiliary transformers and exports net electrical output to the regional transmission network."},elements:["Main Generator Step-Up (GSU) oil-cooled transformer & radiator banks","24 kV isolated-phase bus ducts from Turbine Hall generator","400 kV porcelain bushings, SF6 breaker 52G & surge arresters","Lattice HV transmission take-off pylon & overhead conductors"],connections:["generator","turbine-hall","auxiliary"],getStatusText:n=>`${n.gridVoltageKV.toFixed(0)} kV • 52G ${n.gridBreakerClosed?"CLOSED":"OPEN"}`,getParams:n=>[["Grid Bus Voltage",`${n.gridVoltageKV.toFixed(1)} kV`],["Breaker 52G",`${n.gridBreakerClosed?"CLOSED (SYNC)":"OPEN (ISOL)"}`],["Net Export / Aux",`${n.netElectricalMW.toFixed(0)} / ${n.auxLoadMW.toFixed(0)} MWe`],["Capacity Factor",`${n.capacityFactorPct.toFixed(1)} %`]]}},vi=[{id:"iso",name:"Isometric View",pos:[52,34,62],target:[6,10,0]},{id:"overview",name:"Site Overview",pos:[4,24,66],target:[4,6,0]},{id:"primary",name:"Primary Loop",pos:[-11,14,24],target:[-18,8.5,0]},{id:"containment",name:"Containment",pos:[-6,18,30],target:[-18,9,0]},{id:"turbine",name:"Turbine Hall",pos:[14,13,25],target:[7.5,5.5,0]},{id:"cooling",name:"Cooling & Outfall",pos:[42,16,28],target:[32,8,-1]},{id:"aux",name:"Aux & Switchyard",pos:[-6,20,38],target:[-6,6,1]},{id:"top",name:"Top Plan",pos:[4,74,10],target:[4,2,0]}];/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const To="170",md=0,Zo=1,gd=2,yc=1,Co=2,Fn=3,ii=0,Ze=1,le=2,Ue=0,xi=1,Ra=2,jo=3,Jo=4,Sc=5,Nn=100,vd=101,xd=102,_d=103,Md=104,Nr=200,yd=201,Sd=202,wd=203,Ur=204,kr=205,wc=206,bd=207,bc=208,Ed=209,Td=210,Cd=211,Pd=212,Ad=213,Rd=214,Or=0,Br=1,zr=2,ji=3,Vr=4,Gr=5,Hr=6,Wr=7,Ec=0,Dd=1,Ld=2,ni=0,Tc=1,Cc=2,Pc=3,Po=4,Id=5,Ac=6,Rc=7,Dc=300,Ji=301,Qi=302,Ds=303,$r=304,Vs=306,ta=1e3,kn=1001,Xr=1002,je=1003,Fd=1004,Va=1005,hn=1006,Ys=1007,gi=1008,Gn=1009,Lc=1010,Ic=1011,Da=1012,Ao=1013,_i=1014,Mn=1015,nn=1016,Ro=1017,Do=1018,Mi=1020,Fc=35902,Nc=1021,Uc=1022,yn=1023,kc=1024,Oc=1025,Ki=1026,yi=1027,Gs=1028,Lo=1029,Bc=1030,Io=1031,Fo=1033,Ss=33776,ws=33777,bs=33778,Es=33779,qr=35840,Yr=35841,Kr=35842,Zr=35843,jr=36196,Jr=37492,Qr=37496,to=37808,eo=37809,no=37810,io=37811,ao=37812,so=37813,ro=37814,oo=37815,lo=37816,co=37817,ho=37818,uo=37819,po=37820,fo=37821,Ts=36492,mo=36494,go=36495,zc=36283,vo=36284,xo=36285,_o=36286,Nd=3200,Ud=3201,No=0,kd=1,bn="",Ne="srgb",ia="srgb-linear",Hs="linear",_e="srgb",Ci=7680,Qo=519,Od=512,Bd=513,zd=514,Vc=515,Vd=516,Gd=517,Hd=518,Wd=519,Mo=35044,tl="300 es",On=2e3,Ls=2001;class aa{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const a=this._listeners[t];if(a!==void 0){const s=a.indexOf(e);s!==-1&&a.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const a=i.slice(0);for(let s=0,r=a.length;s<r;s++)a[s].call(this,t);t.target=null}}}const ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let el=1234567;const Sa=Math.PI/180,La=180/Math.PI;function Bn(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[i&255]+ze[i>>8&255]+ze[i>>16&255]+ze[i>>24&255]).toLowerCase()}function Pe(n,t,e){return Math.max(t,Math.min(e,n))}function Uo(n,t){return(n%t+t)%t}function $d(n,t,e,i,a){return i+(n-t)*(a-i)/(e-t)}function Xd(n,t,e){return n!==t?(e-n)/(t-n):0}function wa(n,t,e){return(1-e)*n+e*t}function qd(n,t,e,i){return wa(n,t,1-Math.exp(-e*i))}function Yd(n,t=1){return t-Math.abs(Uo(n,t*2)-t)}function Kd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Zd(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function jd(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Jd(n,t){return n+Math.random()*(t-n)}function Qd(n){return n*(.5-Math.random())}function th(n){n!==void 0&&(el=n);let t=el+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function eh(n){return n*Sa}function nh(n){return n*La}function ih(n){return(n&n-1)===0&&n!==0}function ah(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function sh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function rh(n,t,e,i,a){const s=Math.cos,r=Math.sin,o=s(e/2),l=r(e/2),c=s((t+i)/2),d=r((t+i)/2),h=s((t-i)/2),p=r((t-i)/2),u=s((i-t)/2),m=r((i-t)/2);switch(a){case"XYX":n.set(o*d,l*h,l*p,o*c);break;case"YZY":n.set(l*p,o*d,l*h,o*c);break;case"ZXZ":n.set(l*h,l*p,o*d,o*c);break;case"XZX":n.set(o*d,l*m,l*u,o*c);break;case"YXY":n.set(l*u,o*d,l*m,o*c);break;case"ZYZ":n.set(l*m,l*u,o*d,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+a)}}function _n(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Me(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const oh={DEG2RAD:Sa,RAD2DEG:La,generateUUID:Bn,clamp:Pe,euclideanModulo:Uo,mapLinear:$d,inverseLerp:Xd,lerp:wa,damp:qd,pingpong:Yd,smoothstep:Kd,smootherstep:Zd,randInt:jd,randFloat:Jd,randFloatSpread:Qd,seededRandom:th,degToRad:eh,radToDeg:nh,isPowerOfTwo:ih,ceilPowerOfTwo:ah,floorPowerOfTwo:sh,setQuaternionFromProperEuler:rh,normalize:Me,denormalize:_n};class W{constructor(t=0,e=0){W.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6],this.y=a[1]*e+a[4]*i+a[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),a=Math.sin(e),s=this.x-t.x,r=this.y-t.y;return this.x=s*i-r*a+t.x,this.y=s*a+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jt{constructor(t,e,i,a,s,r,o,l,c){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,a,s,r,o,l,c)}set(t,e,i,a,s,r,o,l,c){const d=this.elements;return d[0]=t,d[1]=a,d[2]=o,d[3]=e,d[4]=s,d[5]=l,d[6]=i,d[7]=r,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,a=e.elements,s=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],d=i[4],h=i[7],p=i[2],u=i[5],m=i[8],v=a[0],g=a[3],f=a[6],_=a[1],M=a[4],x=a[7],C=a[2],y=a[5],T=a[8];return s[0]=r*v+o*_+l*C,s[3]=r*g+o*M+l*y,s[6]=r*f+o*x+l*T,s[1]=c*v+d*_+h*C,s[4]=c*g+d*M+h*y,s[7]=c*f+d*x+h*T,s[2]=p*v+u*_+m*C,s[5]=p*g+u*M+m*y,s[8]=p*f+u*x+m*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*r*d-e*o*c-i*s*d+i*o*l+a*s*c-a*r*l}invert(){const t=this.elements,e=t[0],i=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8],h=d*r-o*c,p=o*l-d*s,u=c*s-r*l,m=e*h+i*p+a*u;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=h*v,t[1]=(a*c-d*i)*v,t[2]=(o*i-a*r)*v,t[3]=p*v,t[4]=(d*e-a*l)*v,t[5]=(a*s-o*e)*v,t[6]=u*v,t[7]=(i*l-c*e)*v,t[8]=(r*e-i*s)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,a,s,r,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-a*c,a*l,-a*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ks.makeScale(t,e)),this}rotate(t){return this.premultiply(Ks.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ks.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let a=0;a<9;a++)if(e[a]!==i[a])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ks=new jt;function Gc(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Is(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function lh(){const n=Is("canvas");return n.style.display="block",n}const nl={};function Ma(n){n in nl||(nl[n]=!0,console.warn(n))}function ch(n,t,e){return new Promise(function(i,a){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:a();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}function dh(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function hh(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ce={enabled:!0,workingColorSpace:ia,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===_e&&(n.r=zn(n.r),n.g=zn(n.g),n.b=zn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===_e&&(n.r=Zi(n.r),n.g=Zi(n.g),n.b=Zi(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===bn?Hs:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function zn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const il=[.64,.33,.3,.6,.15,.06],al=[.2126,.7152,.0722],sl=[.3127,.329],rl=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ol=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ce.define({[ia]:{primaries:il,whitePoint:sl,transfer:Hs,toXYZ:rl,fromXYZ:ol,luminanceCoefficients:al,workingColorSpaceConfig:{unpackColorSpace:Ne},outputColorSpaceConfig:{drawingBufferColorSpace:Ne}},[Ne]:{primaries:il,whitePoint:sl,transfer:_e,toXYZ:rl,fromXYZ:ol,luminanceCoefficients:al,outputColorSpaceConfig:{drawingBufferColorSpace:Ne}}});let Pi;class uh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Pi===void 0&&(Pi=Is("canvas")),Pi.width=t.width,Pi.height=t.height;const i=Pi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Pi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Is("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const a=i.getImageData(0,0,t.width,t.height),s=a.data;for(let r=0;r<s.length;r++)s[r]=zn(s[r]/255)*255;return i.putImageData(a,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(zn(e[i]/255)*255):e[i]=zn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ph=0;class Hc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ph++}),this.uuid=Bn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},a=this.data;if(a!==null){let s;if(Array.isArray(a)){s=[];for(let r=0,o=a.length;r<o;r++)a[r].isDataTexture?s.push(Zs(a[r].image)):s.push(Zs(a[r]))}else s=Zs(a);i.url=s}return e||(t.images[this.uuid]=i),i}}function Zs(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?uh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let fh=0;class He extends aa{constructor(t=He.DEFAULT_IMAGE,e=He.DEFAULT_MAPPING,i=kn,a=kn,s=hn,r=gi,o=yn,l=Gn,c=He.DEFAULT_ANISOTROPY,d=bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fh++}),this.uuid=Bn(),this.name="",this.source=new Hc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ta:t.x=t.x-Math.floor(t.x);break;case kn:t.x=t.x<0?0:1;break;case Xr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ta:t.y=t.y-Math.floor(t.y);break;case kn:t.y=t.y<0?0:1;break;case Xr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=Dc;He.DEFAULT_ANISOTROPY=1;class ve{constructor(t=0,e=0,i=0,a=1){ve.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=a}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,a){return this.x=t,this.y=e,this.z=i,this.w=a,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,a=this.z,s=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*a+r[12]*s,this.y=r[1]*e+r[5]*i+r[9]*a+r[13]*s,this.z=r[2]*e+r[6]*i+r[10]*a+r[14]*s,this.w=r[3]*e+r[7]*i+r[11]*a+r[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,a,s;const l=t.elements,c=l[0],d=l[4],h=l[8],p=l[1],u=l[5],m=l[9],v=l[2],g=l[6],f=l[10];if(Math.abs(d-p)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(d+p)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(c+u+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,x=(u+1)/2,C=(f+1)/2,y=(d+p)/4,T=(h+v)/4,A=(m+g)/4;return M>x&&M>C?M<.01?(i=0,a=.707106781,s=.707106781):(i=Math.sqrt(M),a=y/i,s=T/i):x>C?x<.01?(i=.707106781,a=0,s=.707106781):(a=Math.sqrt(x),i=y/a,s=A/a):C<.01?(i=.707106781,a=.707106781,s=0):(s=Math.sqrt(C),i=T/s,a=A/s),this.set(i,a,s,e),this}let _=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(p-d)*(p-d));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(h-v)/_,this.z=(p-d)/_,this.w=Math.acos((c+u+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class mh extends aa{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);const a={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new He(a,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let o=0;o<r;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let a=0,s=this.textures.length;a<s;a++)this.textures[a].image.width=t,this.textures[a].image.height=e,this.textures[a].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,a=t.textures.length;i<a;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Hc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Je extends mh{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class Wc extends He{constructor(t=null,e=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:a},this.magFilter=je,this.minFilter=je,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class gh extends He{constructor(t=null,e=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:a},this.magFilter=je,this.minFilter=je,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Si{constructor(t=0,e=0,i=0,a=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=a}static slerpFlat(t,e,i,a,s,r,o){let l=i[a+0],c=i[a+1],d=i[a+2],h=i[a+3];const p=s[r+0],u=s[r+1],m=s[r+2],v=s[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h;return}if(o===1){t[e+0]=p,t[e+1]=u,t[e+2]=m,t[e+3]=v;return}if(h!==v||l!==p||c!==u||d!==m){let g=1-o;const f=l*p+c*u+d*m+h*v,_=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){const C=Math.sqrt(M),y=Math.atan2(C,f*_);g=Math.sin(g*y)/C,o=Math.sin(o*y)/C}const x=o*_;if(l=l*g+p*x,c=c*g+u*x,d=d*g+m*x,h=h*g+v*x,g===1-o){const C=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=C,c*=C,d*=C,h*=C}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,a,s,r){const o=i[a],l=i[a+1],c=i[a+2],d=i[a+3],h=s[r],p=s[r+1],u=s[r+2],m=s[r+3];return t[e]=o*m+d*h+l*u-c*p,t[e+1]=l*m+d*p+c*h-o*u,t[e+2]=c*m+d*u+o*p-l*h,t[e+3]=d*m-o*h-l*p-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,a){return this._x=t,this._y=e,this._z=i,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,a=t._y,s=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(a/2),h=o(s/2),p=l(i/2),u=l(a/2),m=l(s/2);switch(r){case"XYZ":this._x=p*d*h+c*u*m,this._y=c*u*h-p*d*m,this._z=c*d*m+p*u*h,this._w=c*d*h-p*u*m;break;case"YXZ":this._x=p*d*h+c*u*m,this._y=c*u*h-p*d*m,this._z=c*d*m-p*u*h,this._w=c*d*h+p*u*m;break;case"ZXY":this._x=p*d*h-c*u*m,this._y=c*u*h+p*d*m,this._z=c*d*m+p*u*h,this._w=c*d*h-p*u*m;break;case"ZYX":this._x=p*d*h-c*u*m,this._y=c*u*h+p*d*m,this._z=c*d*m-p*u*h,this._w=c*d*h+p*u*m;break;case"YZX":this._x=p*d*h+c*u*m,this._y=c*u*h+p*d*m,this._z=c*d*m-p*u*h,this._w=c*d*h-p*u*m;break;case"XZY":this._x=p*d*h-c*u*m,this._y=c*u*h-p*d*m,this._z=c*d*m+p*u*h,this._w=c*d*h+p*u*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,a=Math.sin(i);return this._x=t.x*a,this._y=t.y*a,this._z=t.z*a,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],a=e[4],s=e[8],r=e[1],o=e[5],l=e[9],c=e[2],d=e[6],h=e[10],p=i+o+h;if(p>0){const u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(d-l)*u,this._y=(s-c)*u,this._z=(r-a)*u}else if(i>o&&i>h){const u=2*Math.sqrt(1+i-o-h);this._w=(d-l)/u,this._x=.25*u,this._y=(a+r)/u,this._z=(s+c)/u}else if(o>h){const u=2*Math.sqrt(1+o-i-h);this._w=(s-c)/u,this._x=(a+r)/u,this._y=.25*u,this._z=(l+d)/u}else{const u=2*Math.sqrt(1+h-i-o);this._w=(r-a)/u,this._x=(s+c)/u,this._y=(l+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const a=Math.min(1,e/i);return this.slerp(t,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,a=t._y,s=t._z,r=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=i*d+r*o+a*c-s*l,this._y=a*d+r*l+s*o-i*c,this._z=s*d+r*c+i*l-a*o,this._w=r*d-i*o-a*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,a=this._y,s=this._z,r=this._w;let o=r*t._w+i*t._x+a*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=a,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const u=1-e;return this._w=u*r+e*this._w,this._x=u*i+e*this._x,this._y=u*a+e*this._y,this._z=u*s+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,o),h=Math.sin((1-e)*d)/c,p=Math.sin(e*d)/c;return this._w=r*h+this._w*p,this._x=i*h+this._x*p,this._y=a*h+this._y*p,this._z=s*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),a=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(a*Math.sin(t),a*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,i=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ll.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ll.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,a=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*a,this.y=s[1]*e+s[4]*i+s[7]*a,this.z=s[2]*e+s[5]*i+s[8]*a,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,a=this.z,s=t.elements,r=1/(s[3]*e+s[7]*i+s[11]*a+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*a+s[12])*r,this.y=(s[1]*e+s[5]*i+s[9]*a+s[13])*r,this.z=(s[2]*e+s[6]*i+s[10]*a+s[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,a=this.z,s=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*a-o*i),d=2*(o*e-s*a),h=2*(s*i-r*e);return this.x=e+l*c+r*h-o*d,this.y=i+l*d+o*c-s*h,this.z=a+l*h+s*d-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,a=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*a,this.y=s[1]*e+s[5]*i+s[9]*a,this.z=s[2]*e+s[6]*i+s[10]*a,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,a=t.y,s=t.z,r=e.x,o=e.y,l=e.z;return this.x=a*l-s*o,this.y=s*r-i*l,this.z=i*o-a*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return js.copy(this).projectOnVector(t),this.sub(js)}reflect(t){return this.sub(js.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,a=this.z-t.z;return e*e+i*i+a*a}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const a=Math.sin(e)*t;return this.x=a*Math.sin(i),this.y=Math.cos(e)*t,this.z=a*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),a=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=a,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const js=new R,ll=new Si;class ai{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(fn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(fn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=fn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=s.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,fn):fn.fromBufferAttribute(s,r),fn.applyMatrix4(t.matrixWorld),this.expandByPoint(fn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ga.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ga.copy(i.boundingBox)),Ga.applyMatrix4(t.matrixWorld),this.union(Ga)}const a=t.children;for(let s=0,r=a.length;s<r;s++)this.expandByObject(a[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fn),fn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ca),Ha.subVectors(this.max,ca),Ai.subVectors(t.a,ca),Ri.subVectors(t.b,ca),Di.subVectors(t.c,ca),qn.subVectors(Ri,Ai),Yn.subVectors(Di,Ri),oi.subVectors(Ai,Di);let e=[0,-qn.z,qn.y,0,-Yn.z,Yn.y,0,-oi.z,oi.y,qn.z,0,-qn.x,Yn.z,0,-Yn.x,oi.z,0,-oi.x,-qn.y,qn.x,0,-Yn.y,Yn.x,0,-oi.y,oi.x,0];return!Js(e,Ai,Ri,Di,Ha)||(e=[1,0,0,0,1,0,0,0,1],!Js(e,Ai,Ri,Di,Ha))?!1:(Wa.crossVectors(qn,Yn),e=[Wa.x,Wa.y,Wa.z],Js(e,Ai,Ri,Di,Ha))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(An),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const An=[new R,new R,new R,new R,new R,new R,new R,new R],fn=new R,Ga=new ai,Ai=new R,Ri=new R,Di=new R,qn=new R,Yn=new R,oi=new R,ca=new R,Ha=new R,Wa=new R,li=new R;function Js(n,t,e,i,a){for(let s=0,r=n.length-3;s<=r;s+=3){li.fromArray(n,s);const o=a.x*Math.abs(li.x)+a.y*Math.abs(li.y)+a.z*Math.abs(li.z),l=t.dot(li),c=e.dot(li),d=i.dot(li);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const vh=new ai,da=new R,Qs=new R;class wi{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):vh.setFromPoints(t).getCenter(i);let a=0;for(let s=0,r=t.length;s<r;s++)a=Math.max(a,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(a),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;da.subVectors(t,this.center);const e=da.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),a=(i-this.radius)*.5;this.center.addScaledVector(da,a/i),this.radius+=a}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qs.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(da.copy(t.center).add(Qs)),this.expandByPoint(da.copy(t.center).sub(Qs))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Rn=new R,tr=new R,$a=new R,Kn=new R,er=new R,Xa=new R,nr=new R;class Ws{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Rn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rn.copy(this.origin).addScaledVector(this.direction,e),Rn.distanceToSquared(t))}distanceSqToSegment(t,e,i,a){tr.copy(t).add(e).multiplyScalar(.5),$a.copy(e).sub(t).normalize(),Kn.copy(this.origin).sub(tr);const s=t.distanceTo(e)*.5,r=-this.direction.dot($a),o=Kn.dot(this.direction),l=-Kn.dot($a),c=Kn.lengthSq(),d=Math.abs(1-r*r);let h,p,u,m;if(d>0)if(h=r*l-o,p=r*o-l,m=s*d,h>=0)if(p>=-m)if(p<=m){const v=1/d;h*=v,p*=v,u=h*(h+r*p+2*o)+p*(r*h+p+2*l)+c}else p=s,h=Math.max(0,-(r*p+o)),u=-h*h+p*(p+2*l)+c;else p=-s,h=Math.max(0,-(r*p+o)),u=-h*h+p*(p+2*l)+c;else p<=-m?(h=Math.max(0,-(-r*s+o)),p=h>0?-s:Math.min(Math.max(-s,-l),s),u=-h*h+p*(p+2*l)+c):p<=m?(h=0,p=Math.min(Math.max(-s,-l),s),u=p*(p+2*l)+c):(h=Math.max(0,-(r*s+o)),p=h>0?s:Math.min(Math.max(-s,-l),s),u=-h*h+p*(p+2*l)+c);else p=r>0?-s:s,h=Math.max(0,-(r*p+o)),u=-h*h+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),a&&a.copy(tr).addScaledVector($a,p),u}intersectSphere(t,e){Rn.subVectors(t.center,this.origin);const i=Rn.dot(this.direction),a=Rn.dot(Rn)-i*i,s=t.radius*t.radius;if(a>s)return null;const r=Math.sqrt(s-a),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,a,s,r,o,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(i=(t.min.x-p.x)*c,a=(t.max.x-p.x)*c):(i=(t.max.x-p.x)*c,a=(t.min.x-p.x)*c),d>=0?(s=(t.min.y-p.y)*d,r=(t.max.y-p.y)*d):(s=(t.max.y-p.y)*d,r=(t.min.y-p.y)*d),i>r||s>a||((s>i||isNaN(i))&&(i=s),(r<a||isNaN(a))&&(a=r),h>=0?(o=(t.min.z-p.z)*h,l=(t.max.z-p.z)*h):(o=(t.max.z-p.z)*h,l=(t.min.z-p.z)*h),i>l||o>a)||((o>i||i!==i)&&(i=o),(l<a||a!==a)&&(a=l),a<0)?null:this.at(i>=0?i:a,e)}intersectsBox(t){return this.intersectBox(t,Rn)!==null}intersectTriangle(t,e,i,a,s){er.subVectors(e,t),Xa.subVectors(i,t),nr.crossVectors(er,Xa);let r=this.direction.dot(nr),o;if(r>0){if(a)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Kn.subVectors(this.origin,t);const l=o*this.direction.dot(Xa.crossVectors(Kn,Xa));if(l<0)return null;const c=o*this.direction.dot(er.cross(Kn));if(c<0||l+c>r)return null;const d=-o*Kn.dot(nr);return d<0?null:this.at(d/r,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ae{constructor(t,e,i,a,s,r,o,l,c,d,h,p,u,m,v,g){ae.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,a,s,r,o,l,c,d,h,p,u,m,v,g)}set(t,e,i,a,s,r,o,l,c,d,h,p,u,m,v,g){const f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=a,f[1]=s,f[5]=r,f[9]=o,f[13]=l,f[2]=c,f[6]=d,f[10]=h,f[14]=p,f[3]=u,f[7]=m,f[11]=v,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ae().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,a=1/Li.setFromMatrixColumn(t,0).length(),s=1/Li.setFromMatrixColumn(t,1).length(),r=1/Li.setFromMatrixColumn(t,2).length();return e[0]=i[0]*a,e[1]=i[1]*a,e[2]=i[2]*a,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,a=t.y,s=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(a),c=Math.sin(a),d=Math.cos(s),h=Math.sin(s);if(t.order==="XYZ"){const p=r*d,u=r*h,m=o*d,v=o*h;e[0]=l*d,e[4]=-l*h,e[8]=c,e[1]=u+m*c,e[5]=p-v*c,e[9]=-o*l,e[2]=v-p*c,e[6]=m+u*c,e[10]=r*l}else if(t.order==="YXZ"){const p=l*d,u=l*h,m=c*d,v=c*h;e[0]=p+v*o,e[4]=m*o-u,e[8]=r*c,e[1]=r*h,e[5]=r*d,e[9]=-o,e[2]=u*o-m,e[6]=v+p*o,e[10]=r*l}else if(t.order==="ZXY"){const p=l*d,u=l*h,m=c*d,v=c*h;e[0]=p-v*o,e[4]=-r*h,e[8]=m+u*o,e[1]=u+m*o,e[5]=r*d,e[9]=v-p*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const p=r*d,u=r*h,m=o*d,v=o*h;e[0]=l*d,e[4]=m*c-u,e[8]=p*c+v,e[1]=l*h,e[5]=v*c+p,e[9]=u*c-m,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const p=r*l,u=r*c,m=o*l,v=o*c;e[0]=l*d,e[4]=v-p*h,e[8]=m*h+u,e[1]=h,e[5]=r*d,e[9]=-o*d,e[2]=-c*d,e[6]=u*h+m,e[10]=p-v*h}else if(t.order==="XZY"){const p=r*l,u=r*c,m=o*l,v=o*c;e[0]=l*d,e[4]=-h,e[8]=c*d,e[1]=p*h+v,e[5]=r*d,e[9]=u*h-m,e[2]=m*h-u,e[6]=o*d,e[10]=v*h+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xh,t,_h)}lookAt(t,e,i){const a=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),Zn.crossVectors(i,rn),Zn.lengthSq()===0&&(Math.abs(i.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),Zn.crossVectors(i,rn)),Zn.normalize(),qa.crossVectors(rn,Zn),a[0]=Zn.x,a[4]=qa.x,a[8]=rn.x,a[1]=Zn.y,a[5]=qa.y,a[9]=rn.y,a[2]=Zn.z,a[6]=qa.z,a[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,a=e.elements,s=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],d=i[1],h=i[5],p=i[9],u=i[13],m=i[2],v=i[6],g=i[10],f=i[14],_=i[3],M=i[7],x=i[11],C=i[15],y=a[0],T=a[4],A=a[8],b=a[12],S=a[1],P=a[5],L=a[9],I=a[13],F=a[2],X=a[6],z=a[10],K=a[14],G=a[3],nt=a[7],st=a[11],V=a[15];return s[0]=r*y+o*S+l*F+c*G,s[4]=r*T+o*P+l*X+c*nt,s[8]=r*A+o*L+l*z+c*st,s[12]=r*b+o*I+l*K+c*V,s[1]=d*y+h*S+p*F+u*G,s[5]=d*T+h*P+p*X+u*nt,s[9]=d*A+h*L+p*z+u*st,s[13]=d*b+h*I+p*K+u*V,s[2]=m*y+v*S+g*F+f*G,s[6]=m*T+v*P+g*X+f*nt,s[10]=m*A+v*L+g*z+f*st,s[14]=m*b+v*I+g*K+f*V,s[3]=_*y+M*S+x*F+C*G,s[7]=_*T+M*P+x*X+C*nt,s[11]=_*A+M*L+x*z+C*st,s[15]=_*b+M*I+x*K+C*V,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],a=t[8],s=t[12],r=t[1],o=t[5],l=t[9],c=t[13],d=t[2],h=t[6],p=t[10],u=t[14],m=t[3],v=t[7],g=t[11],f=t[15];return m*(+s*l*h-a*c*h-s*o*p+i*c*p+a*o*u-i*l*u)+v*(+e*l*u-e*c*p+s*r*p-a*r*u+a*c*d-s*l*d)+g*(+e*c*h-e*o*u-s*r*h+i*r*u+s*o*d-i*c*d)+f*(-a*o*d-e*l*h+e*o*p+a*r*h-i*r*p+i*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const a=this.elements;return t.isVector3?(a[12]=t.x,a[13]=t.y,a[14]=t.z):(a[12]=t,a[13]=e,a[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],a=t[2],s=t[3],r=t[4],o=t[5],l=t[6],c=t[7],d=t[8],h=t[9],p=t[10],u=t[11],m=t[12],v=t[13],g=t[14],f=t[15],_=h*g*c-v*p*c+v*l*u-o*g*u-h*l*f+o*p*f,M=m*p*c-d*g*c-m*l*u+r*g*u+d*l*f-r*p*f,x=d*v*c-m*h*c+m*o*u-r*v*u-d*o*f+r*h*f,C=m*h*l-d*v*l-m*o*p+r*v*p+d*o*g-r*h*g,y=e*_+i*M+a*x+s*C;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/y;return t[0]=_*T,t[1]=(v*p*s-h*g*s-v*a*u+i*g*u+h*a*f-i*p*f)*T,t[2]=(o*g*s-v*l*s+v*a*c-i*g*c-o*a*f+i*l*f)*T,t[3]=(h*l*s-o*p*s-h*a*c+i*p*c+o*a*u-i*l*u)*T,t[4]=M*T,t[5]=(d*g*s-m*p*s+m*a*u-e*g*u-d*a*f+e*p*f)*T,t[6]=(m*l*s-r*g*s-m*a*c+e*g*c+r*a*f-e*l*f)*T,t[7]=(r*p*s-d*l*s+d*a*c-e*p*c-r*a*u+e*l*u)*T,t[8]=x*T,t[9]=(m*h*s-d*v*s-m*i*u+e*v*u+d*i*f-e*h*f)*T,t[10]=(r*v*s-m*o*s+m*i*c-e*v*c-r*i*f+e*o*f)*T,t[11]=(d*o*s-r*h*s-d*i*c+e*h*c+r*i*u-e*o*u)*T,t[12]=C*T,t[13]=(d*v*a-m*h*a+m*i*p-e*v*p-d*i*g+e*h*g)*T,t[14]=(m*o*a-r*v*a-m*i*l+e*v*l+r*i*g-e*o*g)*T,t[15]=(r*h*a-d*o*a+d*i*l-e*h*l-r*i*p+e*o*p)*T,this}scale(t){const e=this.elements,i=t.x,a=t.y,s=t.z;return e[0]*=i,e[4]*=a,e[8]*=s,e[1]*=i,e[5]*=a,e[9]*=s,e[2]*=i,e[6]*=a,e[10]*=s,e[3]*=i,e[7]*=a,e[11]*=s,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],a=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,a))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),a=Math.sin(e),s=1-i,r=t.x,o=t.y,l=t.z,c=s*r,d=s*o;return this.set(c*r+i,c*o-a*l,c*l+a*o,0,c*o+a*l,d*o+i,d*l-a*r,0,c*l-a*o,d*l+a*r,s*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,a,s,r){return this.set(1,i,s,0,t,1,r,0,e,a,1,0,0,0,0,1),this}compose(t,e,i){const a=this.elements,s=e._x,r=e._y,o=e._z,l=e._w,c=s+s,d=r+r,h=o+o,p=s*c,u=s*d,m=s*h,v=r*d,g=r*h,f=o*h,_=l*c,M=l*d,x=l*h,C=i.x,y=i.y,T=i.z;return a[0]=(1-(v+f))*C,a[1]=(u+x)*C,a[2]=(m-M)*C,a[3]=0,a[4]=(u-x)*y,a[5]=(1-(p+f))*y,a[6]=(g+_)*y,a[7]=0,a[8]=(m+M)*T,a[9]=(g-_)*T,a[10]=(1-(p+v))*T,a[11]=0,a[12]=t.x,a[13]=t.y,a[14]=t.z,a[15]=1,this}decompose(t,e,i){const a=this.elements;let s=Li.set(a[0],a[1],a[2]).length();const r=Li.set(a[4],a[5],a[6]).length(),o=Li.set(a[8],a[9],a[10]).length();this.determinant()<0&&(s=-s),t.x=a[12],t.y=a[13],t.z=a[14],mn.copy(this);const c=1/s,d=1/r,h=1/o;return mn.elements[0]*=c,mn.elements[1]*=c,mn.elements[2]*=c,mn.elements[4]*=d,mn.elements[5]*=d,mn.elements[6]*=d,mn.elements[8]*=h,mn.elements[9]*=h,mn.elements[10]*=h,e.setFromRotationMatrix(mn),i.x=s,i.y=r,i.z=o,this}makePerspective(t,e,i,a,s,r,o=On){const l=this.elements,c=2*s/(e-t),d=2*s/(i-a),h=(e+t)/(e-t),p=(i+a)/(i-a);let u,m;if(o===On)u=-(r+s)/(r-s),m=-2*r*s/(r-s);else if(o===Ls)u=-r/(r-s),m=-r*s/(r-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,a,s,r,o=On){const l=this.elements,c=1/(e-t),d=1/(i-a),h=1/(r-s),p=(e+t)*c,u=(i+a)*d;let m,v;if(o===On)m=(r+s)*h,v=-2*h;else if(o===Ls)m=s*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let a=0;a<16;a++)if(e[a]!==i[a])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Li=new R,mn=new ae,xh=new R(0,0,0),_h=new R(1,1,1),Zn=new R,qa=new R,rn=new R,cl=new ae,dl=new Si;class Pn{constructor(t=0,e=0,i=0,a=Pn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=a}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,a=this._order){return this._x=t,this._y=e,this._z=i,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const a=t.elements,s=a[0],r=a[4],o=a[8],l=a[1],c=a[5],d=a[9],h=a[2],p=a[6],u=a[10];switch(e){case"XYZ":this._y=Math.asin(Pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-r,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,u),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Pe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Pe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return cl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dl.setFromEuler(this),this.setFromQuaternion(dl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pn.DEFAULT_ORDER="XYZ";class ko{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Mh=0;const hl=new R,Ii=new Si,Dn=new ae,Ya=new R,ha=new R,yh=new R,Sh=new Si,ul=new R(1,0,0),pl=new R(0,1,0),fl=new R(0,0,1),ml={type:"added"},wh={type:"removed"},Fi={type:"childadded",child:null},ir={type:"childremoved",child:null};class Se extends aa{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mh++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Se.DEFAULT_UP.clone();const t=new R,e=new Pn,i=new Si,a=new R(1,1,1);function s(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new ae},normalMatrix:{value:new jt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=Se.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.multiply(Ii),this}rotateOnWorldAxis(t,e){return Ii.setFromAxisAngle(t,e),this.quaternion.premultiply(Ii),this}rotateX(t){return this.rotateOnAxis(ul,t)}rotateY(t){return this.rotateOnAxis(pl,t)}rotateZ(t){return this.rotateOnAxis(fl,t)}translateOnAxis(t,e){return hl.copy(t).applyQuaternion(this.quaternion),this.position.add(hl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ul,t)}translateY(t){return this.translateOnAxis(pl,t)}translateZ(t){return this.translateOnAxis(fl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Dn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ya.copy(t):Ya.set(t,e,i);const a=this.parent;this.updateWorldMatrix(!0,!1),ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Dn.lookAt(ha,Ya,this.up):Dn.lookAt(Ya,ha,this.up),this.quaternion.setFromRotationMatrix(Dn),a&&(Dn.extractRotation(a.matrixWorld),Ii.setFromRotationMatrix(Dn),this.quaternion.premultiply(Ii.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ml),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wh),ir.child=t,this.dispatchEvent(ir),ir.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Dn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ml),Fi.child=t,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,a=this.children.length;i<a;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,t,yh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ha,Sh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,a=e.length;i<a;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,a=e.length;i<a;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,a=e.length;i<a;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const a=this.children;for(let s=0,r=a.length;s<r;s++)a[s].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=s(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];s(t.shapes,h)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(t.materials,this.material[l]));a.material=o}else a.material=s(t.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];a.animations.push(s(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),d=r(t.images),h=r(t.shapes),p=r(t.skeletons),u=r(t.animations),m=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),p.length>0&&(i.skeletons=p),u.length>0&&(i.animations=u),m.length>0&&(i.nodes=m)}return i.object=a,i;function r(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const a=t.children[i];this.add(a.clone())}return this}}Se.DEFAULT_UP=new R(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const gn=new R,Ln=new R,ar=new R,In=new R,Ni=new R,Ui=new R,gl=new R,sr=new R,rr=new R,or=new R,lr=new ve,cr=new ve,dr=new ve;class dn{constructor(t=new R,e=new R,i=new R){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,a){a.subVectors(i,e),gn.subVectors(t,e),a.cross(gn);const s=a.lengthSq();return s>0?a.multiplyScalar(1/Math.sqrt(s)):a.set(0,0,0)}static getBarycoord(t,e,i,a,s){gn.subVectors(a,e),Ln.subVectors(i,e),ar.subVectors(t,e);const r=gn.dot(gn),o=gn.dot(Ln),l=gn.dot(ar),c=Ln.dot(Ln),d=Ln.dot(ar),h=r*c-o*o;if(h===0)return s.set(0,0,0),null;const p=1/h,u=(c*l-o*d)*p,m=(r*d-o*l)*p;return s.set(1-u-m,m,u)}static containsPoint(t,e,i,a){return this.getBarycoord(t,e,i,a,In)===null?!1:In.x>=0&&In.y>=0&&In.x+In.y<=1}static getInterpolation(t,e,i,a,s,r,o,l){return this.getBarycoord(t,e,i,a,In)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,In.x),l.addScaledVector(r,In.y),l.addScaledVector(o,In.z),l)}static getInterpolatedAttribute(t,e,i,a,s,r){return lr.setScalar(0),cr.setScalar(0),dr.setScalar(0),lr.fromBufferAttribute(t,e),cr.fromBufferAttribute(t,i),dr.fromBufferAttribute(t,a),r.setScalar(0),r.addScaledVector(lr,s.x),r.addScaledVector(cr,s.y),r.addScaledVector(dr,s.z),r}static isFrontFacing(t,e,i,a){return gn.subVectors(i,e),Ln.subVectors(t,e),gn.cross(Ln).dot(a)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,a){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[a]),this}setFromAttributeAndIndices(t,e,i,a){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,a),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),gn.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return dn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return dn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,a,s){return dn.getInterpolation(t,this.a,this.b,this.c,e,i,a,s)}containsPoint(t){return dn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return dn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,a=this.b,s=this.c;let r,o;Ni.subVectors(a,i),Ui.subVectors(s,i),sr.subVectors(t,i);const l=Ni.dot(sr),c=Ui.dot(sr);if(l<=0&&c<=0)return e.copy(i);rr.subVectors(t,a);const d=Ni.dot(rr),h=Ui.dot(rr);if(d>=0&&h<=d)return e.copy(a);const p=l*h-d*c;if(p<=0&&l>=0&&d<=0)return r=l/(l-d),e.copy(i).addScaledVector(Ni,r);or.subVectors(t,s);const u=Ni.dot(or),m=Ui.dot(or);if(m>=0&&u<=m)return e.copy(s);const v=u*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(Ui,o);const g=d*m-u*h;if(g<=0&&h-d>=0&&u-m>=0)return gl.subVectors(s,a),o=(h-d)/(h-d+(u-m)),e.copy(a).addScaledVector(gl,o);const f=1/(g+v+p);return r=v*f,o=p*f,e.copy(i).addScaledVector(Ni,r).addScaledVector(Ui,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const $c={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jn={h:0,s:0,l:0},Ka={h:0,s:0,l:0};function hr(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class It{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const a=t;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ne){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,i,a=ce.workingColorSpace){return this.r=t,this.g=e,this.b=i,ce.toWorkingColorSpace(this,a),this}setHSL(t,e,i,a=ce.workingColorSpace){if(t=Uo(t,1),e=Pe(e,0,1),i=Pe(i,0,1),e===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+e):i+e-i*e,r=2*i-s;this.r=hr(r,s,t+1/3),this.g=hr(r,s,t),this.b=hr(r,s,t-1/3)}return ce.toWorkingColorSpace(this,a),this}setStyle(t,e=Ne){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(t)){let s;const r=a[1],o=a[2];switch(r){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(t)){const s=a[1],r=s.length;if(r===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ne){const i=$c[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=zn(t.r),this.g=zn(t.g),this.b=zn(t.b),this}copyLinearToSRGB(t){return this.r=Zi(t.r),this.g=Zi(t.g),this.b=Zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ne){return ce.fromWorkingColorSpace(Ve.copy(this),t),Math.round(Pe(Ve.r*255,0,255))*65536+Math.round(Pe(Ve.g*255,0,255))*256+Math.round(Pe(Ve.b*255,0,255))}getHexString(t=Ne){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace(Ve.copy(this),e);const i=Ve.r,a=Ve.g,s=Ve.b,r=Math.max(i,a,s),o=Math.min(i,a,s);let l,c;const d=(o+r)/2;if(o===r)l=0,c=0;else{const h=r-o;switch(c=d<=.5?h/(r+o):h/(2-r-o),r){case i:l=(a-s)/h+(a<s?6:0);break;case a:l=(s-i)/h+2;break;case s:l=(i-a)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=Ne){ce.fromWorkingColorSpace(Ve.copy(this),t);const e=Ve.r,i=Ve.g,a=Ve.b;return t!==Ne?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(a*255)})`}offsetHSL(t,e,i){return this.getHSL(jn),this.setHSL(jn.h+t,jn.s+e,jn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(jn),t.getHSL(Ka);const i=wa(jn.h,Ka.h,e),a=wa(jn.s,Ka.s,e),s=wa(jn.l,Ka.l,e);return this.setHSL(i,a,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,a=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*a,this.g=s[1]*e+s[4]*i+s[7]*a,this.b=s[2]*e+s[5]*i+s[8]*a,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new It;It.NAMES=$c;let bh=0;class Hn extends aa{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bh++}),this.uuid=Bn(),this.name="",this.blending=xi,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ur,this.blendDst=kr,this.blendEquation=Nn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ci,this.stencilZFail=Ci,this.stencilZPass=Ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const a=this[e];if(a===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(i):a&&a.isVector3&&i&&i.isVector3?a.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==xi&&(i.blending=this.blending),this.side!==ii&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ur&&(i.blendSrc=this.blendSrc),this.blendDst!==kr&&(i.blendDst=this.blendDst),this.blendEquation!==Nn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ji&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Qo&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ci&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ci&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ci&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function a(s){const r=[];for(const o in s){const l=s[o];delete l.metadata,r.push(l)}return r}if(e){const s=a(t.textures),r=a(t.images);s.length>0&&(i.textures=s),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const a=e.length;i=new Array(a);for(let s=0;s!==a;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Oo extends Hn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=Ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ce=new R,Za=new W;class ke{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Mo,this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let a=0,s=this.itemSize;a<s;a++)this.array[t+a]=e.array[i+a];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Za.fromBufferAttribute(this,e),Za.applyMatrix3(t),this.setXY(e,Za.x,Za.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=_n(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=_n(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=_n(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=_n(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=_n(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,a){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),a=Me(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=a,this}setXYZW(t,e,i,a,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),a=Me(a,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=a,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Mo&&(t.usage=this.usage),t}}class Xc extends ke{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class qc extends ke{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class Jt extends ke{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Eh=0;const cn=new ae,ur=new Se,ki=new R,on=new ai,ua=new ai,Ie=new R;class be extends aa{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eh++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gc(t)?qc:Xc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new jt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(t),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,i){return cn.makeTranslation(t,e,i),this.applyMatrix4(cn),this}scale(t,e,i){return cn.makeScale(t,e,i),this.applyMatrix4(cn),this}lookAt(t){return ur.lookAt(t),ur.updateMatrix(),this.applyMatrix4(ur.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ki).negate(),this.translate(ki.x,ki.y,ki.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let a=0,s=t.length;a<s;a++){const r=t[a];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Jt(i,3))}else{for(let i=0,a=e.count;i<a;i++){const s=t[i];e.setXYZ(i,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,a=e.length;i<a;i++){const s=e[i];on.setFromBufferAttribute(s),this.morphTargetsRelative?(Ie.addVectors(this.boundingBox.min,on.min),this.boundingBox.expandByPoint(Ie),Ie.addVectors(this.boundingBox.max,on.max),this.boundingBox.expandByPoint(Ie)):(this.boundingBox.expandByPoint(on.min),this.boundingBox.expandByPoint(on.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const i=this.boundingSphere.center;if(on.setFromBufferAttribute(t),e)for(let s=0,r=e.length;s<r;s++){const o=e[s];ua.setFromBufferAttribute(o),this.morphTargetsRelative?(Ie.addVectors(on.min,ua.min),on.expandByPoint(Ie),Ie.addVectors(on.max,ua.max),on.expandByPoint(Ie)):(on.expandByPoint(ua.min),on.expandByPoint(ua.max))}on.getCenter(i);let a=0;for(let s=0,r=t.count;s<r;s++)Ie.fromBufferAttribute(t,s),a=Math.max(a,i.distanceToSquared(Ie));if(e)for(let s=0,r=e.length;s<r;s++){const o=e[s],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Ie.fromBufferAttribute(o,c),l&&(ki.fromBufferAttribute(t,c),Ie.add(ki)),a=Math.max(a,i.distanceToSquared(Ie))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,a=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ke(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<i.count;A++)o[A]=new R,l[A]=new R;const c=new R,d=new R,h=new R,p=new W,u=new W,m=new W,v=new R,g=new R;function f(A,b,S){c.fromBufferAttribute(i,A),d.fromBufferAttribute(i,b),h.fromBufferAttribute(i,S),p.fromBufferAttribute(s,A),u.fromBufferAttribute(s,b),m.fromBufferAttribute(s,S),d.sub(c),h.sub(c),u.sub(p),m.sub(p);const P=1/(u.x*m.y-m.x*u.y);isFinite(P)&&(v.copy(d).multiplyScalar(m.y).addScaledVector(h,-u.y).multiplyScalar(P),g.copy(h).multiplyScalar(u.x).addScaledVector(d,-m.x).multiplyScalar(P),o[A].add(v),o[b].add(v),o[S].add(v),l[A].add(g),l[b].add(g),l[S].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let A=0,b=_.length;A<b;++A){const S=_[A],P=S.start,L=S.count;for(let I=P,F=P+L;I<F;I+=3)f(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const M=new R,x=new R,C=new R,y=new R;function T(A){C.fromBufferAttribute(a,A),y.copy(C);const b=o[A];M.copy(b),M.sub(C.multiplyScalar(C.dot(b))).normalize(),x.crossVectors(y,b);const P=x.dot(l[A])<0?-1:1;r.setXYZW(A,M.x,M.y,M.z,P)}for(let A=0,b=_.length;A<b;++A){const S=_[A],P=S.start,L=S.count;for(let I=P,F=P+L;I<F;I+=3)T(t.getX(I+0)),T(t.getX(I+1)),T(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let p=0,u=i.count;p<u;p++)i.setXYZ(p,0,0,0);const a=new R,s=new R,r=new R,o=new R,l=new R,c=new R,d=new R,h=new R;if(t)for(let p=0,u=t.count;p<u;p+=3){const m=t.getX(p+0),v=t.getX(p+1),g=t.getX(p+2);a.fromBufferAttribute(e,m),s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),d.subVectors(r,s),h.subVectors(a,s),d.cross(h),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(d),l.add(d),c.add(d),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,u=e.count;p<u;p+=3)a.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),r.fromBufferAttribute(e,p+2),d.subVectors(r,s),h.subVectors(a,s),d.cross(h),i.setXYZ(p+0,d.x,d.y,d.z),i.setXYZ(p+1,d.x,d.y,d.z),i.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ie.fromBufferAttribute(t,e),Ie.normalize(),t.setXYZ(e,Ie.x,Ie.y,Ie.z)}toNonIndexed(){function t(o,l){const c=o.array,d=o.itemSize,h=o.normalized,p=new c.constructor(l.length*d);let u=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?u=l[v]*o.data.stride+o.offset:u=l[v]*d;for(let f=0;f<d;f++)p[m++]=c[u++]}return new ke(p,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new be,i=this.index.array,a=this.attributes;for(const o in a){const l=a[o],c=t(l,i);e.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let d=0,h=c.length;d<h;d++){const p=c[d],u=t(p,i);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const a={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,p=c.length;h<p;h++){const u=c[h];d.push(u.toJSON(t.data))}d.length>0&&(a[l]=d,s=!0)}s&&(t.data.morphAttributes=a,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const a=t.attributes;for(const c in a){const d=a[c];this.setAttribute(c,d.clone(e))}const s=t.morphAttributes;for(const c in s){const d=[],h=s[c];for(let p=0,u=h.length;p<u;p++)d.push(h[p].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,d=r.length;c<d;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const vl=new ae,ci=new Ws,ja=new wi,xl=new R,Ja=new R,Qa=new R,ts=new R,pr=new R,es=new R,_l=new R,ns=new R;class j extends Se{constructor(t=new be,e=new Oo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const a=e[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){const i=this.geometry,a=i.attributes.position,s=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(a,t);const o=this.morphTargetInfluences;if(s&&o){es.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const d=o[l],h=s[l];d!==0&&(pr.fromBufferAttribute(h,t),r?es.addScaledVector(pr,d):es.addScaledVector(pr.sub(e),d))}e.add(es)}return e}raycast(t,e){const i=this.geometry,a=this.material,s=this.matrixWorld;a!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ja.copy(i.boundingSphere),ja.applyMatrix4(s),ci.copy(t.ray).recast(t.near),!(ja.containsPoint(ci.origin)===!1&&(ci.intersectSphere(ja,xl)===null||ci.origin.distanceToSquared(xl)>(t.far-t.near)**2))&&(vl.copy(s).invert(),ci.copy(t.ray).applyMatrix4(vl),!(i.boundingBox!==null&&ci.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ci)))}_computeIntersections(t,e,i){let a;const s=this.geometry,r=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,p=s.groups,u=s.drawRange;if(o!==null)if(Array.isArray(r))for(let m=0,v=p.length;m<v;m++){const g=p[m],f=r[g.materialIndex],_=Math.max(g.start,u.start),M=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let x=_,C=M;x<C;x+=3){const y=o.getX(x),T=o.getX(x+1),A=o.getX(x+2);a=is(this,f,t,i,c,d,h,y,T,A),a&&(a.faceIndex=Math.floor(x/3),a.face.materialIndex=g.materialIndex,e.push(a))}}else{const m=Math.max(0,u.start),v=Math.min(o.count,u.start+u.count);for(let g=m,f=v;g<f;g+=3){const _=o.getX(g),M=o.getX(g+1),x=o.getX(g+2);a=is(this,r,t,i,c,d,h,_,M,x),a&&(a.faceIndex=Math.floor(g/3),e.push(a))}}else if(l!==void 0)if(Array.isArray(r))for(let m=0,v=p.length;m<v;m++){const g=p[m],f=r[g.materialIndex],_=Math.max(g.start,u.start),M=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let x=_,C=M;x<C;x+=3){const y=x,T=x+1,A=x+2;a=is(this,f,t,i,c,d,h,y,T,A),a&&(a.faceIndex=Math.floor(x/3),a.face.materialIndex=g.materialIndex,e.push(a))}}else{const m=Math.max(0,u.start),v=Math.min(l.count,u.start+u.count);for(let g=m,f=v;g<f;g+=3){const _=g,M=g+1,x=g+2;a=is(this,r,t,i,c,d,h,_,M,x),a&&(a.faceIndex=Math.floor(g/3),e.push(a))}}}}function Th(n,t,e,i,a,s,r,o){let l;if(t.side===Ze?l=i.intersectTriangle(r,s,a,!0,o):l=i.intersectTriangle(a,s,r,t.side===ii,o),l===null)return null;ns.copy(o),ns.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(ns);return c<e.near||c>e.far?null:{distance:c,point:ns.clone(),object:n}}function is(n,t,e,i,a,s,r,o,l,c){n.getVertexPosition(o,Ja),n.getVertexPosition(l,Qa),n.getVertexPosition(c,ts);const d=Th(n,t,e,i,Ja,Qa,ts,_l);if(d){const h=new R;dn.getBarycoord(_l,Ja,Qa,ts,h),a&&(d.uv=dn.getInterpolatedAttribute(a,o,l,c,h,new W)),s&&(d.uv1=dn.getInterpolatedAttribute(s,o,l,c,h,new W)),r&&(d.normal=dn.getInterpolatedAttribute(r,o,l,c,h,new R),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const p={a:o,b:l,c,normal:new R,materialIndex:0};dn.getNormal(Ja,Qa,ts,p.normal),d.face=p,d.barycoord=h}return d}class zt extends be{constructor(t=1,e=1,i=1,a=1,s=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:a,heightSegments:s,depthSegments:r};const o=this;a=Math.floor(a),s=Math.floor(s),r=Math.floor(r);const l=[],c=[],d=[],h=[];let p=0,u=0;m("z","y","x",-1,-1,i,e,t,r,s,0),m("z","y","x",1,-1,i,e,-t,r,s,1),m("x","z","y",1,1,t,i,e,a,r,2),m("x","z","y",1,-1,t,i,-e,a,r,3),m("x","y","z",1,-1,t,e,i,a,s,4),m("x","y","z",-1,-1,t,e,-i,a,s,5),this.setIndex(l),this.setAttribute("position",new Jt(c,3)),this.setAttribute("normal",new Jt(d,3)),this.setAttribute("uv",new Jt(h,2));function m(v,g,f,_,M,x,C,y,T,A,b){const S=x/T,P=C/A,L=x/2,I=C/2,F=y/2,X=T+1,z=A+1;let K=0,G=0;const nt=new R;for(let st=0;st<z;st++){const V=st*P-I;for(let rt=0;rt<X;rt++){const ut=rt*S-L;nt[v]=ut*_,nt[g]=V*M,nt[f]=F,c.push(nt.x,nt.y,nt.z),nt[v]=0,nt[g]=0,nt[f]=y>0?1:-1,d.push(nt.x,nt.y,nt.z),h.push(rt/T),h.push(1-st/A),K+=1}}for(let st=0;st<A;st++)for(let V=0;V<T;V++){const rt=p+V+X*st,ut=p+V+X*(st+1),B=p+(V+1)+X*(st+1),et=p+(V+1)+X*st;l.push(rt,ut,et),l.push(ut,B,et),G+=6}o.addGroup(u,G,b),u+=G,p+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ea(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const a=n[e][i];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=a.clone():Array.isArray(a)?t[e][i]=a.slice():t[e][i]=a}}return t}function Ye(n){const t={};for(let e=0;e<n.length;e++){const i=ea(n[e]);for(const a in i)t[a]=i[a]}return t}function Ch(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Yc(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const Cn={clone:ea,merge:Ye};var Ph=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ah=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ee extends Hn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ph,this.fragmentShader=Ah,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ea(t.uniforms),this.uniformsGroups=Ch(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const a in this.uniforms){const r=this.uniforms[a].value;r&&r.isTexture?e.uniforms[a]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[a]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[a]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[a]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[a]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[a]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[a]={type:"m4",value:r.toArray()}:e.uniforms[a]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const a in this.extensions)this.extensions[a]===!0&&(i[a]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class Kc extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=On}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Jn=new R,Ml=new W,yl=new W;class en extends Kc{constructor(t=50,e=1,i=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=a,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=La*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Sa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return La*2*Math.atan(Math.tan(Sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z)}getViewSize(t,e){return this.getViewBounds(t,Ml,yl),e.subVectors(yl,Ml)}setViewOffset(t,e,i,a,s,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Sa*.5*this.fov)/this.zoom,i=2*e,a=this.aspect*i,s=-.5*a;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;s+=r.offsetX*a/l,e-=r.offsetY*i/c,a*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+a,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Oi=-90,Bi=1;class Rh extends Se{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new en(Oi,Bi,t,e);a.layers=this.layers,this.add(a);const s=new en(Oi,Bi,t,e);s.layers=this.layers,this.add(s);const r=new en(Oi,Bi,t,e);r.layers=this.layers,this.add(r);const o=new en(Oi,Bi,t,e);o.layers=this.layers,this.add(o);const l=new en(Oi,Bi,t,e);l.layers=this.layers,this.add(l);const c=new en(Oi,Bi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,a,s,r,o,l]=e;for(const c of e)this.remove(c);if(t===On)i.up.set(0,1,0),i.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ls)i.up.set(0,-1,0),i.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:a}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[s,r,o,l,c,d]=this.children,h=t.getRenderTarget(),p=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,a),t.render(e,s),t.setRenderTarget(i,1,a),t.render(e,r),t.setRenderTarget(i,2,a),t.render(e,o),t.setRenderTarget(i,3,a),t.render(e,l),t.setRenderTarget(i,4,a),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,a),t.render(e,d),t.setRenderTarget(h,p,u),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Zc extends He{constructor(t,e,i,a,s,r,o,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:Ji,super(t,e,i,a,s,r,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Dh extends Je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},a=[i,i,i,i,i,i];this.texture=new Zc(a,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:hn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},a=new zt(5,5,5),s=new Ee({name:"CubemapFromEquirect",uniforms:ea(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ze,blending:Ue});s.uniforms.tEquirect.value=e;const r=new j(a,s),o=e.minFilter;return e.minFilter===gi&&(e.minFilter=hn),new Rh(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,i,a){const s=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,a);t.setRenderTarget(s)}}const fr=new R,Lh=new R,Ih=new jt;class Qn{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,a){return this.normal.set(t,e,i),this.constant=a,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const a=fr.subVectors(i,e).cross(Lh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(a,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(fr),a=this.normal.dot(i);if(a===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const s=-(t.start.dot(this.normal)+this.constant)/a;return s<0||s>1?null:e.copy(t.start).addScaledVector(i,s)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Ih.getNormalMatrix(t),a=this.coplanarPoint(fr).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-a.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const di=new wi,as=new R;class Bo{constructor(t=new Qn,e=new Qn,i=new Qn,a=new Qn,s=new Qn,r=new Qn){this.planes=[t,e,i,a,s,r]}set(t,e,i,a,s,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(a),o[4].copy(s),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=On){const i=this.planes,a=t.elements,s=a[0],r=a[1],o=a[2],l=a[3],c=a[4],d=a[5],h=a[6],p=a[7],u=a[8],m=a[9],v=a[10],g=a[11],f=a[12],_=a[13],M=a[14],x=a[15];if(i[0].setComponents(l-s,p-c,g-u,x-f).normalize(),i[1].setComponents(l+s,p+c,g+u,x+f).normalize(),i[2].setComponents(l+r,p+d,g+m,x+_).normalize(),i[3].setComponents(l-r,p-d,g-m,x-_).normalize(),i[4].setComponents(l-o,p-h,g-v,x-M).normalize(),e===On)i[5].setComponents(l+o,p+h,g+v,x+M).normalize();else if(e===Ls)i[5].setComponents(o,h,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(t){return di.center.set(0,0,0),di.radius=.7071067811865476,di.applyMatrix4(t.matrixWorld),this.intersectsSphere(di)}intersectsSphere(t){const e=this.planes,i=t.center,a=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<a)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const a=e[i];if(as.x=a.normal.x>0?t.max.x:t.min.x,as.y=a.normal.y>0?t.max.y:t.min.y,as.z=a.normal.z>0?t.max.z:t.min.z,a.distanceToPoint(as)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function jc(){let n=null,t=!1,e=null,i=null;function a(s,r){e(s,r),i=n.requestAnimationFrame(a)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(a),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function Fh(n){const t=new WeakMap;function e(o,l){const c=o.array,d=o.usage,h=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,d),o.onUploadCallback();let u;if(c instanceof Float32Array)u=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=n.SHORT;else if(c instanceof Uint32Array)u=n.UNSIGNED_INT;else if(c instanceof Int32Array)u=n.INT;else if(c instanceof Int8Array)u=n.BYTE;else if(c instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const d=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,d);else{h.sort((u,m)=>u.start-m.start);let p=0;for(let u=1;u<h.length;u++){const m=h[p],v=h[u];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++p,h[p]=v)}h.length=p+1;for(let u=0,m=h.length;u<m;u++){const v=h[u];n.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:a,remove:s,update:r}}class Vn extends be{constructor(t=1,e=1,i=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:a};const s=t/2,r=e/2,o=Math.floor(i),l=Math.floor(a),c=o+1,d=l+1,h=t/o,p=e/l,u=[],m=[],v=[],g=[];for(let f=0;f<d;f++){const _=f*p-r;for(let M=0;M<c;M++){const x=M*h-s;m.push(x,-_,0),v.push(0,0,1),g.push(M/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let _=0;_<o;_++){const M=_+c*f,x=_+c*(f+1),C=_+1+c*(f+1),y=_+1+c*f;u.push(M,x,y),u.push(x,C,y)}this.setIndex(u),this.setAttribute("position",new Jt(m,3)),this.setAttribute("normal",new Jt(v,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vn(t.width,t.height,t.widthSegments,t.heightSegments)}}var Nh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Uh=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,kh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Oh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vh=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Gh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hh=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Wh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$h=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qh=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Yh=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Kh=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Zh=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,jh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,eu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,iu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,au=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,su=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,ru=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ou=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,cu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,du=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hu="gl_FragColor = linearToOutputTexel( gl_FragColor );",uu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,fu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mu=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,gu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vu=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,xu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_u=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Su=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,wu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Eu=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tu=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,Cu=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Pu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Au=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ru=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Du=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lu=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Iu=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Fu=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Nu=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Uu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ku=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ou=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vu=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Wu=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$u=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qu=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ku=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zu=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,ju=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ju=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Qu=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,np=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ip=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ap=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,sp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,op=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,dp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,hp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,up=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,vp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,xp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,_p=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Mp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yp=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Sp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,bp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ep=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ap=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ip=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Np=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Op=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Vp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Gp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Hp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$p=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Yp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Kp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Qp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tf=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ef=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,nf=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,af=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sf=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,rf=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,of=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cf=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,df=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hf=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,uf=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,pf=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ff=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Yt={alphahash_fragment:Nh,alphahash_pars_fragment:Uh,alphamap_fragment:kh,alphamap_pars_fragment:Oh,alphatest_fragment:Bh,alphatest_pars_fragment:zh,aomap_fragment:Vh,aomap_pars_fragment:Gh,batching_pars_vertex:Hh,batching_vertex:Wh,begin_vertex:$h,beginnormal_vertex:Xh,bsdfs:qh,iridescence_fragment:Yh,bumpmap_pars_fragment:Kh,clipping_planes_fragment:Zh,clipping_planes_pars_fragment:jh,clipping_planes_pars_vertex:Jh,clipping_planes_vertex:Qh,color_fragment:tu,color_pars_fragment:eu,color_pars_vertex:nu,color_vertex:iu,common:au,cube_uv_reflection_fragment:su,defaultnormal_vertex:ru,displacementmap_pars_vertex:ou,displacementmap_vertex:lu,emissivemap_fragment:cu,emissivemap_pars_fragment:du,colorspace_fragment:hu,colorspace_pars_fragment:uu,envmap_fragment:pu,envmap_common_pars_fragment:fu,envmap_pars_fragment:mu,envmap_pars_vertex:gu,envmap_physical_pars_fragment:Cu,envmap_vertex:vu,fog_vertex:xu,fog_pars_vertex:_u,fog_fragment:Mu,fog_pars_fragment:yu,gradientmap_pars_fragment:Su,lightmap_pars_fragment:wu,lights_lambert_fragment:bu,lights_lambert_pars_fragment:Eu,lights_pars_begin:Tu,lights_toon_fragment:Pu,lights_toon_pars_fragment:Au,lights_phong_fragment:Ru,lights_phong_pars_fragment:Du,lights_physical_fragment:Lu,lights_physical_pars_fragment:Iu,lights_fragment_begin:Fu,lights_fragment_maps:Nu,lights_fragment_end:Uu,logdepthbuf_fragment:ku,logdepthbuf_pars_fragment:Ou,logdepthbuf_pars_vertex:Bu,logdepthbuf_vertex:zu,map_fragment:Vu,map_pars_fragment:Gu,map_particle_fragment:Hu,map_particle_pars_fragment:Wu,metalnessmap_fragment:$u,metalnessmap_pars_fragment:Xu,morphinstance_vertex:qu,morphcolor_vertex:Yu,morphnormal_vertex:Ku,morphtarget_pars_vertex:Zu,morphtarget_vertex:ju,normal_fragment_begin:Ju,normal_fragment_maps:Qu,normal_pars_fragment:tp,normal_pars_vertex:ep,normal_vertex:np,normalmap_pars_fragment:ip,clearcoat_normal_fragment_begin:ap,clearcoat_normal_fragment_maps:sp,clearcoat_pars_fragment:rp,iridescence_pars_fragment:op,opaque_fragment:lp,packing:cp,premultiplied_alpha_fragment:dp,project_vertex:hp,dithering_fragment:up,dithering_pars_fragment:pp,roughnessmap_fragment:fp,roughnessmap_pars_fragment:mp,shadowmap_pars_fragment:gp,shadowmap_pars_vertex:vp,shadowmap_vertex:xp,shadowmask_pars_fragment:_p,skinbase_vertex:Mp,skinning_pars_vertex:yp,skinning_vertex:Sp,skinnormal_vertex:wp,specularmap_fragment:bp,specularmap_pars_fragment:Ep,tonemapping_fragment:Tp,tonemapping_pars_fragment:Cp,transmission_fragment:Pp,transmission_pars_fragment:Ap,uv_pars_fragment:Rp,uv_pars_vertex:Dp,uv_vertex:Lp,worldpos_vertex:Ip,background_vert:Fp,background_frag:Np,backgroundCube_vert:Up,backgroundCube_frag:kp,cube_vert:Op,cube_frag:Bp,depth_vert:zp,depth_frag:Vp,distanceRGBA_vert:Gp,distanceRGBA_frag:Hp,equirect_vert:Wp,equirect_frag:$p,linedashed_vert:Xp,linedashed_frag:qp,meshbasic_vert:Yp,meshbasic_frag:Kp,meshlambert_vert:Zp,meshlambert_frag:jp,meshmatcap_vert:Jp,meshmatcap_frag:Qp,meshnormal_vert:tf,meshnormal_frag:ef,meshphong_vert:nf,meshphong_frag:af,meshphysical_vert:sf,meshphysical_frag:rf,meshtoon_vert:of,meshtoon_frag:lf,points_vert:cf,points_frag:df,shadow_vert:hf,shadow_frag:uf,sprite_vert:pf,sprite_frag:ff},vt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},wn={basic:{uniforms:Ye([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Ye([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new It(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Ye([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Ye([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Ye([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new It(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Ye([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Ye([vt.points,vt.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Ye([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Ye([vt.common,vt.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Ye([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Ye([vt.sprite,vt.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:Ye([vt.common,vt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:Ye([vt.lights,vt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};wn.physical={uniforms:Ye([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};const ss={r:0,b:0,g:0},hi=new Pn,mf=new ae;function gf(n,t,e,i,a,s,r){const o=new It(0);let l=s===!0?0:1,c,d,h=null,p=0,u=null;function m(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?e:t).get(M)),M}function v(_){let M=!1;const x=m(_);x===null?f(o,l):x&&x.isColor&&(f(x,1),M=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(_,M){const x=m(M);x&&(x.isCubeTexture||x.mapping===Vs)?(d===void 0&&(d=new j(new zt(1,1,1),new Ee({name:"BackgroundCubeMaterial",uniforms:ea(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(C,y,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(d)),hi.copy(M.backgroundRotation),hi.x*=-1,hi.y*=-1,hi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(hi.y*=-1,hi.z*=-1),d.material.uniforms.envMap.value=x,d.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(mf.makeRotationFromEuler(hi)),d.material.toneMapped=ce.getTransfer(x.colorSpace)!==_e,(h!==x||p!==x.version||u!==n.toneMapping)&&(d.material.needsUpdate=!0,h=x,p=x.version,u=n.toneMapping),d.layers.enableAll(),_.unshift(d,d.geometry,d.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new j(new Vn(2,2),new Ee({name:"BackgroundMaterial",uniforms:ea(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ce.getTransfer(x.colorSpace)!==_e,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||p!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,p=x.version,u=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function f(_,M){_.getRGB(ss,Yc(n)),i.buffers.color.setClear(ss.r,ss.g,ss.b,M,r)}return{getClearColor:function(){return o},setClearColor:function(_,M=1){o.set(_),l=M,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,f(o,l)},render:v,addToRenderList:g}}function vf(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},a=p(null);let s=a,r=!1;function o(S,P,L,I,F){let X=!1;const z=h(I,L,P);s!==z&&(s=z,c(s.object)),X=u(S,I,L,F),X&&m(S,I,L,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(X||r)&&(r=!1,x(S,P,L,I),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function d(S){return n.deleteVertexArray(S)}function h(S,P,L){const I=L.wireframe===!0;let F=i[S.id];F===void 0&&(F={},i[S.id]=F);let X=F[P.id];X===void 0&&(X={},F[P.id]=X);let z=X[I];return z===void 0&&(z=p(l()),X[I]=z),z}function p(S){const P=[],L=[],I=[];for(let F=0;F<e;F++)P[F]=0,L[F]=0,I[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:L,attributeDivisors:I,object:S,attributes:{},index:null}}function u(S,P,L,I){const F=s.attributes,X=P.attributes;let z=0;const K=L.getAttributes();for(const G in K)if(K[G].location>=0){const st=F[G];let V=X[G];if(V===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(V=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(V=S.instanceColor)),st===void 0||st.attribute!==V||V&&st.data!==V.data)return!0;z++}return s.attributesNum!==z||s.index!==I}function m(S,P,L,I){const F={},X=P.attributes;let z=0;const K=L.getAttributes();for(const G in K)if(K[G].location>=0){let st=X[G];st===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(st=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(st=S.instanceColor));const V={};V.attribute=st,st&&st.data&&(V.data=st.data),F[G]=V,z++}s.attributes=F,s.attributesNum=z,s.index=I}function v(){const S=s.newAttributes;for(let P=0,L=S.length;P<L;P++)S[P]=0}function g(S){f(S,0)}function f(S,P){const L=s.newAttributes,I=s.enabledAttributes,F=s.attributeDivisors;L[S]=1,I[S]===0&&(n.enableVertexAttribArray(S),I[S]=1),F[S]!==P&&(n.vertexAttribDivisor(S,P),F[S]=P)}function _(){const S=s.newAttributes,P=s.enabledAttributes;for(let L=0,I=P.length;L<I;L++)P[L]!==S[L]&&(n.disableVertexAttribArray(L),P[L]=0)}function M(S,P,L,I,F,X,z){z===!0?n.vertexAttribIPointer(S,P,L,F,X):n.vertexAttribPointer(S,P,L,I,F,X)}function x(S,P,L,I){v();const F=I.attributes,X=L.getAttributes(),z=P.defaultAttributeValues;for(const K in X){const G=X[K];if(G.location>=0){let nt=F[K];if(nt===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(nt=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(nt=S.instanceColor)),nt!==void 0){const st=nt.normalized,V=nt.itemSize,rt=t.get(nt);if(rt===void 0)continue;const ut=rt.buffer,B=rt.type,et=rt.bytesPerElement,dt=B===n.INT||B===n.UNSIGNED_INT||nt.gpuType===Ao;if(nt.isInterleavedBufferAttribute){const tt=nt.data,gt=tt.stride,Mt=nt.offset;if(tt.isInstancedInterleavedBuffer){for(let Et=0;Et<G.locationSize;Et++)f(G.location+Et,tt.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let Et=0;Et<G.locationSize;Et++)g(G.location+Et);n.bindBuffer(n.ARRAY_BUFFER,ut);for(let Et=0;Et<G.locationSize;Et++)M(G.location+Et,V/G.locationSize,B,st,gt*et,(Mt+V/G.locationSize*Et)*et,dt)}else{if(nt.isInstancedBufferAttribute){for(let tt=0;tt<G.locationSize;tt++)f(G.location+tt,nt.meshPerAttribute);S.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let tt=0;tt<G.locationSize;tt++)g(G.location+tt);n.bindBuffer(n.ARRAY_BUFFER,ut);for(let tt=0;tt<G.locationSize;tt++)M(G.location+tt,V/G.locationSize,B,st,V*et,V/G.locationSize*tt*et,dt)}}else if(z!==void 0){const st=z[K];if(st!==void 0)switch(st.length){case 2:n.vertexAttrib2fv(G.location,st);break;case 3:n.vertexAttrib3fv(G.location,st);break;case 4:n.vertexAttrib4fv(G.location,st);break;default:n.vertexAttrib1fv(G.location,st)}}}}_()}function C(){A();for(const S in i){const P=i[S];for(const L in P){const I=P[L];for(const F in I)d(I[F].object),delete I[F];delete P[L]}delete i[S]}}function y(S){if(i[S.id]===void 0)return;const P=i[S.id];for(const L in P){const I=P[L];for(const F in I)d(I[F].object),delete I[F];delete P[L]}delete i[S.id]}function T(S){for(const P in i){const L=i[P];if(L[S.id]===void 0)continue;const I=L[S.id];for(const F in I)d(I[F].object),delete I[F];delete L[S.id]}}function A(){b(),r=!0,s!==a&&(s=a,c(s.object))}function b(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:A,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:y,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function xf(n,t,e){let i;function a(c){i=c}function s(c,d){n.drawArrays(i,c,d),e.update(d,i,1)}function r(c,d,h){h!==0&&(n.drawArraysInstanced(i,c,d,h),e.update(d,i,h))}function o(c,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,h);let u=0;for(let m=0;m<h;m++)u+=d[m];e.update(u,i,1)}function l(c,d,h,p){if(h===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let m=0;m<c.length;m++)r(c[m],d[m],p[m]);else{u.multiDrawArraysInstancedWEBGL(i,c,0,d,0,p,0,h);let m=0;for(let v=0;v<h;v++)m+=d[v]*p[v];e.update(m,i,1)}}this.setMode=a,this.render=s,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function _f(n,t,e,i){let a;function s(){if(a!==void 0)return a;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");a=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function r(T){return!(T!==yn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const A=T===nn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Gn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Mn&&!A)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=m>0,y=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:p,maxTextures:u,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:x,vertexTextures:C,maxSamples:y}}function Mf(n){const t=this;let e=null,i=0,a=!1,s=!1;const r=new Qn,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){const u=h.length!==0||p||i!==0||a;return a=p,i=h.length,u},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,p){e=d(h,p,0)},this.setState=function(h,p,u){const m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,f=n.get(h);if(!a||m===null||m.length===0||s&&!g)s?d(null):c();else{const _=s?0:i,M=_*4;let x=f.clippingState||null;l.value=x,x=d(m,p,M,u);for(let C=0;C!==M;++C)x[C]=e[C];f.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function d(h,p,u,m){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const f=u+v*4,_=p.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<f)&&(g=new Float32Array(f));for(let M=0,x=u;M!==v;++M,x+=4)r.copy(h[M]).applyMatrix4(_,o),r.normal.toArray(g,x),g[x+3]=r.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function yf(n){let t=new WeakMap;function e(r,o){return o===Ds?r.mapping=Ji:o===$r&&(r.mapping=Qi),r}function i(r){if(r&&r.isTexture){const o=r.mapping;if(o===Ds||o===$r)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Dh(l.height);return c.fromEquirectangularTexture(n,r),t.set(r,c),r.addEventListener("dispose",a),e(c.texture,r.mapping)}else return null}}return r}function a(r){const o=r.target;o.removeEventListener("dispose",a);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function s(){t=new WeakMap}return{get:i,dispose:s}}class zo extends Kc{constructor(t=-1,e=1,i=1,a=-1,s=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=a,this.near=s,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,a,s,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=a,this.view.width=s,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let s=i-t,r=i+t,o=a+e,l=a-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,r=s+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Yi=4,Sl=[.125,.215,.35,.446,.526,.582],fi=20,mr=new zo,wl=new It;let gr=null,vr=0,xr=0,_r=!1;const pi=(1+Math.sqrt(5))/2,zi=1/pi,bl=[new R(-pi,zi,0),new R(pi,zi,0),new R(-zi,0,pi),new R(zi,0,pi),new R(0,pi,-zi),new R(0,pi,zi),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class yo{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,a=100){gr=this._renderer.getRenderTarget(),vr=this._renderer.getActiveCubeFace(),xr=this._renderer.getActiveMipmapLevel(),_r=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,i,a,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(gr,vr,xr),this._renderer.xr.enabled=_r,t.scissorTest=!1,rs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ji||t.mapping===Qi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),gr=this._renderer.getRenderTarget(),vr=this._renderer.getActiveCubeFace(),xr=this._renderer.getActiveMipmapLevel(),_r=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:hn,minFilter:hn,generateMipmaps:!1,type:nn,format:yn,colorSpace:ia,depthBuffer:!1},a=El(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=El(t,e,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sf(s)),this._blurMaterial=wf(s,t,e)}return a}_compileMaterial(t){const e=new j(this._lodPlanes[0],t);this._renderer.compile(e,mr)}_sceneToCubeUV(t,e,i,a){const o=new en(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,p=d.toneMapping;d.getClearColor(wl),d.toneMapping=ni,d.autoClear=!1;const u=new Oo({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),m=new j(new zt,u);let v=!1;const g=t.background;g?g.isColor&&(u.color.copy(g),t.background=null,v=!0):(u.color.copy(wl),v=!0);for(let f=0;f<6;f++){const _=f%3;_===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):_===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const M=this._cubeSize;rs(a,_*M,f>2?M:0,M,M),d.setRenderTarget(a),v&&d.render(m,o),d.render(t,o)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=p,d.autoClear=h,t.background=g}_textureToCubeUV(t,e){const i=this._renderer,a=t.mapping===Ji||t.mapping===Qi;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Tl());const s=a?this._cubemapMaterial:this._equirectMaterial,r=new j(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;const l=this._cubeSize;rs(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,mr)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const a=this._lodPlanes.length;for(let s=1;s<a;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=bl[(a-s-1)%bl.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,a,s){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,a,"latitudinal",s),this._halfBlur(r,t,i,i,a,"longitudinal",s)}_halfBlur(t,e,i,a,s,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new j(this._lodPlanes[a],c),p=c.uniforms,u=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*fi-1),v=s/m,g=isFinite(s)?1+Math.floor(d*v):fi;g>fi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${fi}`);const f=[];let _=0;for(let T=0;T<fi;++T){const A=T/v,b=Math.exp(-A*A/2);f.push(b),T===0?_+=b:T<g&&(_+=2*b)}for(let T=0;T<f.length;T++)f[T]=f[T]/_;p.envMap.value=t.texture,p.samples.value=g,p.weights.value=f,p.latitudinal.value=r==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:M}=this;p.dTheta.value=m,p.mipInt.value=M-i;const x=this._sizeLods[a],C=3*x*(a>M-Yi?a-M+Yi:0),y=4*(this._cubeSize-x);rs(e,C,y,3*x,2*x),l.setRenderTarget(e),l.render(h,mr)}}function Sf(n){const t=[],e=[],i=[];let a=n;const s=n-Yi+1+Sl.length;for(let r=0;r<s;r++){const o=Math.pow(2,a);e.push(o);let l=1/o;r>n-Yi?l=Sl[r-n+Yi-1]:r===0&&(l=0),i.push(l);const c=1/(o-2),d=-c,h=1+c,p=[d,d,h,d,h,h,d,d,h,h,d,h],u=6,m=6,v=3,g=2,f=1,_=new Float32Array(v*m*u),M=new Float32Array(g*m*u),x=new Float32Array(f*m*u);for(let y=0;y<u;y++){const T=y%3*2/3-1,A=y>2?0:-1,b=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];_.set(b,v*m*y),M.set(p,g*m*y);const S=[y,y,y,y,y,y];x.set(S,f*m*y)}const C=new be;C.setAttribute("position",new ke(_,v)),C.setAttribute("uv",new ke(M,g)),C.setAttribute("faceIndex",new ke(x,f)),t.push(C),a>Yi&&a--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function El(n,t,e){const i=new Je(n,t,e);return i.texture.mapping=Vs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function rs(n,t,e,i,a){n.viewport.set(t,e,i,a),n.scissor.set(t,e,i,a)}function wf(n,t,e){const i=new Float32Array(fi),a=new R(0,1,0);return new Ee({name:"SphericalGaussianBlur",defines:{n:fi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Vo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Ue,depthTest:!1,depthWrite:!1})}function Tl(){return new Ee({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Ue,depthTest:!1,depthWrite:!1})}function Cl(){return new Ee({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ue,depthTest:!1,depthWrite:!1})}function Vo(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function bf(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Ds||l===$r,d=l===Ji||l===Qi;if(c||d){let h=t.get(o);const p=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return e===null&&(e=new yo(n)),h=c?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const u=o.image;return c&&u&&u.height>0||d&&u&&a(u)?(e===null&&(e=new yo(n)),h=c?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function a(o){let l=0;const c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function Ef(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let a;switch(i){case"WEBGL_depth_texture":a=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=n.getExtension(i)}return t[i]=a,a}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const a=e(i);return a===null&&Ma("THREE.WebGLRenderer: "+i+" extension not supported."),a}}}function Tf(n,t,e,i){const a={},s=new WeakMap;function r(h){const p=h.target;p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);for(const m in p.morphAttributes){const v=p.morphAttributes[m];for(let g=0,f=v.length;g<f;g++)t.remove(v[g])}p.removeEventListener("dispose",r),delete a[p.id];const u=s.get(p);u&&(t.remove(u),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function o(h,p){return a[p.id]===!0||(p.addEventListener("dispose",r),a[p.id]=!0,e.memory.geometries++),p}function l(h){const p=h.attributes;for(const m in p)t.update(p[m],n.ARRAY_BUFFER);const u=h.morphAttributes;for(const m in u){const v=u[m];for(let g=0,f=v.length;g<f;g++)t.update(v[g],n.ARRAY_BUFFER)}}function c(h){const p=[],u=h.index,m=h.attributes.position;let v=0;if(u!==null){const _=u.array;v=u.version;for(let M=0,x=_.length;M<x;M+=3){const C=_[M+0],y=_[M+1],T=_[M+2];p.push(C,y,y,T,T,C)}}else if(m!==void 0){const _=m.array;v=m.version;for(let M=0,x=_.length/3-1;M<x;M+=3){const C=M+0,y=M+1,T=M+2;p.push(C,y,y,T,T,C)}}else return;const g=new(Gc(p)?qc:Xc)(p,1);g.version=v;const f=s.get(h);f&&t.remove(f),s.set(h,g)}function d(h){const p=s.get(h);if(p){const u=h.index;u!==null&&p.version<u.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:d}}function Cf(n,t,e){let i;function a(p){i=p}let s,r;function o(p){s=p.type,r=p.bytesPerElement}function l(p,u){n.drawElements(i,u,s,p*r),e.update(u,i,1)}function c(p,u,m){m!==0&&(n.drawElementsInstanced(i,u,s,p*r,m),e.update(u,i,m))}function d(p,u,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,p,0,m);let g=0;for(let f=0;f<m;f++)g+=u[f];e.update(g,i,1)}function h(p,u,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<p.length;f++)c(p[f]/r,u[f],v[f]);else{g.multiDrawElementsInstancedWEBGL(i,u,0,s,p,0,v,0,m);let f=0;for(let _=0;_<m;_++)f+=u[_]*v[_];e.update(f,i,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Pf(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,r,o){switch(e.calls++,r){case n.TRIANGLES:e.triangles+=o*(s/3);break;case n.LINES:e.lines+=o*(s/2);break;case n.LINE_STRIP:e.lines+=o*(s-1);break;case n.LINE_LOOP:e.lines+=o*s;break;case n.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function a(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:a,update:i}}function Af(n,t,e){const i=new WeakMap,a=new ve;function s(r,o,l){const c=r.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let p=i.get(o);if(p===void 0||p.count!==h){let b=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",b)};p!==void 0&&p.texture.dispose();const u=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],_=o.morphAttributes.color||[];let M=0;u===!0&&(M=1),m===!0&&(M=2),v===!0&&(M=3);let x=o.attributes.position.count*M,C=1;x>t.maxTextureSize&&(C=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const y=new Float32Array(x*C*4*h),T=new Wc(y,x,C,h);T.type=Mn,T.needsUpdate=!0;const A=M*4;for(let S=0;S<h;S++){const P=g[S],L=f[S],I=_[S],F=x*C*4*S;for(let X=0;X<P.count;X++){const z=X*A;u===!0&&(a.fromBufferAttribute(P,X),y[F+z+0]=a.x,y[F+z+1]=a.y,y[F+z+2]=a.z,y[F+z+3]=0),m===!0&&(a.fromBufferAttribute(L,X),y[F+z+4]=a.x,y[F+z+5]=a.y,y[F+z+6]=a.z,y[F+z+7]=0),v===!0&&(a.fromBufferAttribute(I,X),y[F+z+8]=a.x,y[F+z+9]=a.y,y[F+z+10]=a.z,y[F+z+11]=I.itemSize===4?a.w:1)}}p={count:h,texture:T,size:new W(x,C)},i.set(o,p),o.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,e);else{let u=0;for(let v=0;v<c.length;v++)u+=c[v];const m=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:s}}function Rf(n,t,e,i){let a=new WeakMap;function s(l){const c=i.render.frame,d=l.geometry,h=t.get(l,d);if(a.get(h)!==c&&(t.update(h),a.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),a.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;a.get(p)!==c&&(p.update(),a.set(p,c))}return h}function r(){a=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:r}}class Go extends He{constructor(t,e,i,a,s,r,o,l,c,d=Ki){if(d!==Ki&&d!==yi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===Ki&&(i=_i),i===void 0&&d===yi&&(i=Mi),super(null,a,s,r,o,l,d,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:je,this.minFilter=l!==void 0?l:je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Jc=new He,Pl=new Go(1,1),Qc=new Wc,td=new gh,ed=new Zc,Al=[],Rl=[],Dl=new Float32Array(16),Ll=new Float32Array(9),Il=new Float32Array(4);function sa(n,t,e){const i=n[0];if(i<=0||i>0)return n;const a=t*e;let s=Al[a];if(s===void 0&&(s=new Float32Array(a),Al[a]=s),t!==0){i.toArray(s,0);for(let r=1,o=0;r!==t;++r)o+=e,n[r].toArray(s,o)}return s}function Re(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function De(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function $s(n,t){let e=Rl[t];e===void 0&&(e=new Int32Array(t),Rl[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Df(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Lf(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;n.uniform2fv(this.addr,t),De(e,t)}}function If(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;n.uniform3fv(this.addr,t),De(e,t)}}function Ff(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;n.uniform4fv(this.addr,t),De(e,t)}}function Nf(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Re(e,i))return;Il.set(i),n.uniformMatrix2fv(this.addr,!1,Il),De(e,i)}}function Uf(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Re(e,i))return;Ll.set(i),n.uniformMatrix3fv(this.addr,!1,Ll),De(e,i)}}function kf(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Re(e,i))return;Dl.set(i),n.uniformMatrix4fv(this.addr,!1,Dl),De(e,i)}}function Of(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Bf(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;n.uniform2iv(this.addr,t),De(e,t)}}function zf(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;n.uniform3iv(this.addr,t),De(e,t)}}function Vf(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;n.uniform4iv(this.addr,t),De(e,t)}}function Gf(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Hf(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;n.uniform2uiv(this.addr,t),De(e,t)}}function Wf(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;n.uniform3uiv(this.addr,t),De(e,t)}}function $f(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;n.uniform4uiv(this.addr,t),De(e,t)}}function Xf(n,t,e){const i=this.cache,a=e.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a);let s;this.type===n.SAMPLER_2D_SHADOW?(Pl.compareFunction=Vc,s=Pl):s=Jc,e.setTexture2D(t||s,a)}function qf(n,t,e){const i=this.cache,a=e.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),e.setTexture3D(t||td,a)}function Yf(n,t,e){const i=this.cache,a=e.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),e.setTextureCube(t||ed,a)}function Kf(n,t,e){const i=this.cache,a=e.allocateTextureUnit();i[0]!==a&&(n.uniform1i(this.addr,a),i[0]=a),e.setTexture2DArray(t||Qc,a)}function Zf(n){switch(n){case 5126:return Df;case 35664:return Lf;case 35665:return If;case 35666:return Ff;case 35674:return Nf;case 35675:return Uf;case 35676:return kf;case 5124:case 35670:return Of;case 35667:case 35671:return Bf;case 35668:case 35672:return zf;case 35669:case 35673:return Vf;case 5125:return Gf;case 36294:return Hf;case 36295:return Wf;case 36296:return $f;case 35678:case 36198:case 36298:case 36306:case 35682:return Xf;case 35679:case 36299:case 36307:return qf;case 35680:case 36300:case 36308:case 36293:return Yf;case 36289:case 36303:case 36311:case 36292:return Kf}}function jf(n,t){n.uniform1fv(this.addr,t)}function Jf(n,t){const e=sa(t,this.size,2);n.uniform2fv(this.addr,e)}function Qf(n,t){const e=sa(t,this.size,3);n.uniform3fv(this.addr,e)}function tm(n,t){const e=sa(t,this.size,4);n.uniform4fv(this.addr,e)}function em(n,t){const e=sa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function nm(n,t){const e=sa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function im(n,t){const e=sa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function am(n,t){n.uniform1iv(this.addr,t)}function sm(n,t){n.uniform2iv(this.addr,t)}function rm(n,t){n.uniform3iv(this.addr,t)}function om(n,t){n.uniform4iv(this.addr,t)}function lm(n,t){n.uniform1uiv(this.addr,t)}function cm(n,t){n.uniform2uiv(this.addr,t)}function dm(n,t){n.uniform3uiv(this.addr,t)}function hm(n,t){n.uniform4uiv(this.addr,t)}function um(n,t,e){const i=this.cache,a=t.length,s=$s(e,a);Re(i,s)||(n.uniform1iv(this.addr,s),De(i,s));for(let r=0;r!==a;++r)e.setTexture2D(t[r]||Jc,s[r])}function pm(n,t,e){const i=this.cache,a=t.length,s=$s(e,a);Re(i,s)||(n.uniform1iv(this.addr,s),De(i,s));for(let r=0;r!==a;++r)e.setTexture3D(t[r]||td,s[r])}function fm(n,t,e){const i=this.cache,a=t.length,s=$s(e,a);Re(i,s)||(n.uniform1iv(this.addr,s),De(i,s));for(let r=0;r!==a;++r)e.setTextureCube(t[r]||ed,s[r])}function mm(n,t,e){const i=this.cache,a=t.length,s=$s(e,a);Re(i,s)||(n.uniform1iv(this.addr,s),De(i,s));for(let r=0;r!==a;++r)e.setTexture2DArray(t[r]||Qc,s[r])}function gm(n){switch(n){case 5126:return jf;case 35664:return Jf;case 35665:return Qf;case 35666:return tm;case 35674:return em;case 35675:return nm;case 35676:return im;case 5124:case 35670:return am;case 35667:case 35671:return sm;case 35668:case 35672:return rm;case 35669:case 35673:return om;case 5125:return lm;case 36294:return cm;case 36295:return dm;case 36296:return hm;case 35678:case 36198:case 36298:case 36306:case 35682:return um;case 35679:case 36299:case 36307:return pm;case 35680:case 36300:case 36308:case 36293:return fm;case 36289:case 36303:case 36311:case 36292:return mm}}class vm{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Zf(e.type)}}class xm{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gm(e.type)}}class _m{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const a=this.seq;for(let s=0,r=a.length;s!==r;++s){const o=a[s];o.setValue(t,e[o.id],i)}}}const Mr=/(\w+)(\])?(\[|\.)?/g;function Fl(n,t){n.seq.push(t),n.map[t.id]=t}function Mm(n,t,e){const i=n.name,a=i.length;for(Mr.lastIndex=0;;){const s=Mr.exec(i),r=Mr.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===a){Fl(e,c===void 0?new vm(o,n,t):new xm(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new _m(o),Fl(e,h)),e=h}}}class Cs{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const s=t.getActiveUniform(e,a),r=t.getUniformLocation(e,s.name);Mm(s,r,this)}}setValue(t,e,i,a){const s=this.map[e];s!==void 0&&s.setValue(t,i,a)}setOptional(t,e,i){const a=e[i];a!==void 0&&this.setValue(t,i,a)}static upload(t,e,i,a){for(let s=0,r=e.length;s!==r;++s){const o=e[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,a)}}static seqWithValue(t,e){const i=[];for(let a=0,s=t.length;a!==s;++a){const r=t[a];r.id in e&&i.push(r)}return i}}function Nl(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const ym=37297;let Sm=0;function wm(n,t){const e=n.split(`
`),i=[],a=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let r=a;r<s;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const Ul=new jt;function bm(n){ce._getMatrix(Ul,ce.workingColorSpace,n);const t=`mat3( ${Ul.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(n)){case Hs:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function kl(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),a=n.getShaderInfoLog(t).trim();if(i&&a==="")return"";const s=/ERROR: 0:(\d+)/.exec(a);if(s){const r=parseInt(s[1]);return e.toUpperCase()+`

`+a+`

`+wm(n.getShaderSource(t),r)}else return a}function Em(n,t){const e=bm(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Tm(n,t){let e;switch(t){case Tc:e="Linear";break;case Cc:e="Reinhard";break;case Pc:e="Cineon";break;case Po:e="ACESFilmic";break;case Ac:e="AgX";break;case Rc:e="Neutral";break;case Id:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const os=new R;function Cm(){ce.getLuminanceCoefficients(os);const n=os.x.toFixed(4),t=os.y.toFixed(4),e=os.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ya).join(`
`)}function Am(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Rm(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let a=0;a<i;a++){const s=n.getActiveAttrib(t,a),r=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),e[r]={type:s.type,location:n.getAttribLocation(t,r),locationSize:o}}return e}function ya(n){return n!==""}function Ol(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Bl(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Dm=/^[ \t]*#include +<([\w\d./]+)>/gm;function So(n){return n.replace(Dm,Im)}const Lm=new Map;function Im(n,t){let e=Yt[t];if(e===void 0){const i=Lm.get(t);if(i!==void 0)e=Yt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return So(e)}const Fm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zl(n){return n.replace(Fm,Nm)}function Nm(n,t,e,i){let a="";for(let s=parseInt(t);s<parseInt(e);s++)a+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return a}function Vl(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Um(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===yc?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Co?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Fn&&(t="SHADOWMAP_TYPE_VSM"),t}function km(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ji:case Qi:t="ENVMAP_TYPE_CUBE";break;case Vs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Om(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Qi:t="ENVMAP_MODE_REFRACTION";break}return t}function Bm(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ec:t="ENVMAP_BLENDING_MULTIPLY";break;case Dd:t="ENVMAP_BLENDING_MIX";break;case Ld:t="ENVMAP_BLENDING_ADD";break}return t}function zm(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Vm(n,t,e,i){const a=n.getContext(),s=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=Um(e),c=km(e),d=Om(e),h=Bm(e),p=zm(e),u=Pm(e),m=Am(s),v=a.createProgram();let g,f,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ya).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ya).join(`
`),f.length>0&&(f+=`
`)):(g=[Vl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ya).join(`
`),f=[Vl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?Yt.tonemapping_pars_fragment:"",e.toneMapping!==ni?Tm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Em("linearToOutputTexel",e.outputColorSpace),Cm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ya).join(`
`)),r=So(r),r=Ol(r,e),r=Bl(r,e),o=So(o),o=Ol(o,e),o=Bl(o,e),r=zl(r),o=zl(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===tl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===tl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const M=_+g+r,x=_+f+o,C=Nl(a,a.VERTEX_SHADER,M),y=Nl(a,a.FRAGMENT_SHADER,x);a.attachShader(v,C),a.attachShader(v,y),e.index0AttributeName!==void 0?a.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&a.bindAttribLocation(v,0,"position"),a.linkProgram(v);function T(P){if(n.debug.checkShaderErrors){const L=a.getProgramInfoLog(v).trim(),I=a.getShaderInfoLog(C).trim(),F=a.getShaderInfoLog(y).trim();let X=!0,z=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(a,v,C,y);else{const K=kl(a,C,"vertex"),G=kl(a,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+L+`
`+K+`
`+G)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(I===""||F==="")&&(z=!1);z&&(P.diagnostics={runnable:X,programLog:L,vertexShader:{log:I,prefix:g},fragmentShader:{log:F,prefix:f}})}a.deleteShader(C),a.deleteShader(y),A=new Cs(a,v),b=Rm(a,v)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=a.getProgramParameter(v,ym)),S},this.destroy=function(){i.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=y,this}let Gm=0;class Hm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,a=this._getShaderStage(e),s=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(a)===!1&&(r.add(a),a.usedTimes++),r.has(s)===!1&&(r.add(s),s.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Wm(t),e.set(t,i)),i}}class Wm{constructor(t){this.id=Gm++,this.code=t,this.usedTimes=0}}function $m(n,t,e,i,a,s,r){const o=new ko,l=new Hm,c=new Set,d=[],h=a.logarithmicDepthBuffer,p=a.vertexTextures;let u=a.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,S,P,L,I){const F=L.fog,X=I.geometry,z=b.isMeshStandardMaterial?L.environment:null,K=(b.isMeshStandardMaterial?e:t).get(b.envMap||z),G=K&&K.mapping===Vs?K.image.height:null,nt=m[b.type];b.precision!==null&&(u=a.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));const st=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,V=st!==void 0?st.length:0;let rt=0;X.morphAttributes.position!==void 0&&(rt=1),X.morphAttributes.normal!==void 0&&(rt=2),X.morphAttributes.color!==void 0&&(rt=3);let ut,B,et,dt;if(nt){const me=wn[nt];ut=me.vertexShader,B=me.fragmentShader}else ut=b.vertexShader,B=b.fragmentShader,l.update(b),et=l.getVertexShaderID(b),dt=l.getFragmentShaderID(b);const tt=n.getRenderTarget(),gt=n.state.buffers.depth.getReversed(),Mt=I.isInstancedMesh===!0,Et=I.isBatchedMesh===!0,kt=!!b.map,Wt=!!b.matcap,Gt=!!K,U=!!b.aoMap,de=!!b.lightMap,Kt=!!b.bumpMap,Zt=!!b.normalMap,Nt=!!b.displacementMap,he=!!b.emissiveMap,Ft=!!b.metalnessMap,D=!!b.roughnessMap,w=b.anisotropy>0,H=b.clearcoat>0,it=b.dispersion>0,ot=b.iridescence>0,Q=b.sheen>0,Ct=b.transmission>0,ft=w&&!!b.anisotropyMap,mt=H&&!!b.clearcoatMap,$t=H&&!!b.clearcoatNormalMap,ct=H&&!!b.clearcoatRoughnessMap,bt=ot&&!!b.iridescenceMap,Ut=ot&&!!b.iridescenceThicknessMap,Bt=Q&&!!b.sheenColorMap,Tt=Q&&!!b.sheenRoughnessMap,te=!!b.specularMap,Ot=!!b.specularColorMap,se=!!b.specularIntensityMap,N=Ct&&!!b.transmissionMap,pt=Ct&&!!b.thicknessMap,Z=!!b.gradientMap,at=!!b.alphaMap,yt=b.alphaTest>0,_t=!!b.alphaHash,Xt=!!b.extensions;let we=ni;b.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(we=n.toneMapping);const Te={shaderID:nt,shaderType:b.type,shaderName:b.name,vertexShader:ut,fragmentShader:B,defines:b.defines,customVertexShaderID:et,customFragmentShaderID:dt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:Et,batchingColor:Et&&I._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&I.instanceColor!==null,instancingMorph:Mt&&I.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:tt===null?n.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:ia,alphaToCoverage:!!b.alphaToCoverage,map:kt,matcap:Wt,envMap:Gt,envMapMode:Gt&&K.mapping,envMapCubeUVHeight:G,aoMap:U,lightMap:de,bumpMap:Kt,normalMap:Zt,displacementMap:p&&Nt,emissiveMap:he,normalMapObjectSpace:Zt&&b.normalMapType===kd,normalMapTangentSpace:Zt&&b.normalMapType===No,metalnessMap:Ft,roughnessMap:D,anisotropy:w,anisotropyMap:ft,clearcoat:H,clearcoatMap:mt,clearcoatNormalMap:$t,clearcoatRoughnessMap:ct,dispersion:it,iridescence:ot,iridescenceMap:bt,iridescenceThicknessMap:Ut,sheen:Q,sheenColorMap:Bt,sheenRoughnessMap:Tt,specularMap:te,specularColorMap:Ot,specularIntensityMap:se,transmission:Ct,transmissionMap:N,thicknessMap:pt,gradientMap:Z,opaque:b.transparent===!1&&b.blending===xi&&b.alphaToCoverage===!1,alphaMap:at,alphaTest:yt,alphaHash:_t,combine:b.combine,mapUv:kt&&v(b.map.channel),aoMapUv:U&&v(b.aoMap.channel),lightMapUv:de&&v(b.lightMap.channel),bumpMapUv:Kt&&v(b.bumpMap.channel),normalMapUv:Zt&&v(b.normalMap.channel),displacementMapUv:Nt&&v(b.displacementMap.channel),emissiveMapUv:he&&v(b.emissiveMap.channel),metalnessMapUv:Ft&&v(b.metalnessMap.channel),roughnessMapUv:D&&v(b.roughnessMap.channel),anisotropyMapUv:ft&&v(b.anisotropyMap.channel),clearcoatMapUv:mt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:$t&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&v(b.sheenRoughnessMap.channel),specularMapUv:te&&v(b.specularMap.channel),specularColorMapUv:Ot&&v(b.specularColorMap.channel),specularIntensityMapUv:se&&v(b.specularIntensityMap.channel),transmissionMapUv:N&&v(b.transmissionMap.channel),thicknessMapUv:pt&&v(b.thicknessMap.channel),alphaMapUv:at&&v(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Zt||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!X.attributes.uv&&(kt||at),fog:!!F,useFog:b.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:gt,skinning:I.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:rt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:we,decodeVideoTexture:kt&&b.map.isVideoTexture===!0&&ce.getTransfer(b.map.colorSpace)===_e,decodeVideoTextureEmissive:he&&b.emissiveMap.isVideoTexture===!0&&ce.getTransfer(b.emissiveMap.colorSpace)===_e,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===le,flipSided:b.side===Ze,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Xt&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&b.extensions.multiDraw===!0||Et)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Te.vertexUv1s=c.has(1),Te.vertexUv2s=c.has(2),Te.vertexUv3s=c.has(3),c.clear(),Te}function f(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const P in b.defines)S.push(P),S.push(b.defines[P]);return b.isRawShaderMaterial===!1&&(_(S,b),M(S,b),S.push(n.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function _(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function M(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),b.push(o.mask)}function x(b){const S=m[b.type];let P;if(S){const L=wn[S];P=Cn.clone(L.uniforms)}else P=b.uniforms;return P}function C(b,S){let P;for(let L=0,I=d.length;L<I;L++){const F=d[L];if(F.cacheKey===S){P=F,++P.usedTimes;break}}return P===void 0&&(P=new Vm(n,S,b,s),d.push(P)),P}function y(b){if(--b.usedTimes===0){const S=d.indexOf(b);d[S]=d[d.length-1],d.pop(),b.destroy()}}function T(b){l.remove(b)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:x,acquireProgram:C,releaseProgram:y,releaseShaderCache:T,programs:d,dispose:A}}function Xm(){let n=new WeakMap;function t(r){return n.has(r)}function e(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function a(r,o,l){n.get(r)[o]=l}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:a,dispose:s}}function qm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Gl(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Hl(){const n=[];let t=0;const e=[],i=[],a=[];function s(){t=0,e.length=0,i.length=0,a.length=0}function r(h,p,u,m,v,g){let f=n[t];return f===void 0?(f={id:h.id,object:h,geometry:p,material:u,groupOrder:m,renderOrder:h.renderOrder,z:v,group:g},n[t]=f):(f.id=h.id,f.object=h,f.geometry=p,f.material=u,f.groupOrder=m,f.renderOrder=h.renderOrder,f.z=v,f.group=g),t++,f}function o(h,p,u,m,v,g){const f=r(h,p,u,m,v,g);u.transmission>0?i.push(f):u.transparent===!0?a.push(f):e.push(f)}function l(h,p,u,m,v,g){const f=r(h,p,u,m,v,g);u.transmission>0?i.unshift(f):u.transparent===!0?a.unshift(f):e.unshift(f)}function c(h,p){e.length>1&&e.sort(h||qm),i.length>1&&i.sort(p||Gl),a.length>1&&a.sort(p||Gl)}function d(){for(let h=t,p=n.length;h<p;h++){const u=n[h];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:a,init:s,push:o,unshift:l,finish:d,sort:c}}function Ym(){let n=new WeakMap;function t(i,a){const s=n.get(i);let r;return s===void 0?(r=new Hl,n.set(i,[r])):a>=s.length?(r=new Hl,s.push(r)):r=s[a],r}function e(){n=new WeakMap}return{get:t,dispose:e}}function Km(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new It};break;case"SpotLight":e={position:new R,direction:new R,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new R,halfWidth:new R,halfHeight:new R};break}return n[t.id]=e,e}}}function Zm(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let jm=0;function Jm(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Qm(n){const t=new Km,e=Zm(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new R);const a=new R,s=new ae,r=new ae;function o(c){let d=0,h=0,p=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let u=0,m=0,v=0,g=0,f=0,_=0,M=0,x=0,C=0,y=0,T=0;c.sort(Jm);for(let b=0,S=c.length;b<S;b++){const P=c[b],L=P.color,I=P.intensity,F=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)d+=L.r*I,h+=L.g*I,p+=L.b*I;else if(P.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(P.sh.coefficients[z],I);T++}else if(P.isDirectionalLight){const z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const K=P.shadow,G=e.get(P);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,i.directionalShadow[u]=G,i.directionalShadowMap[u]=X,i.directionalShadowMatrix[u]=P.shadow.matrix,_++}i.directional[u]=z,u++}else if(P.isSpotLight){const z=t.get(P);z.position.setFromMatrixPosition(P.matrixWorld),z.color.copy(L).multiplyScalar(I),z.distance=F,z.coneCos=Math.cos(P.angle),z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),z.decay=P.decay,i.spot[v]=z;const K=P.shadow;if(P.map&&(i.spotLightMap[C]=P.map,C++,K.updateMatrices(P),P.castShadow&&y++),i.spotLightMatrix[v]=K.matrix,P.castShadow){const G=e.get(P);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,i.spotShadow[v]=G,i.spotShadowMap[v]=X,x++}v++}else if(P.isRectAreaLight){const z=t.get(P);z.color.copy(L).multiplyScalar(I),z.halfWidth.set(P.width*.5,0,0),z.halfHeight.set(0,P.height*.5,0),i.rectArea[g]=z,g++}else if(P.isPointLight){const z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),z.distance=P.distance,z.decay=P.decay,P.castShadow){const K=P.shadow,G=e.get(P);G.shadowIntensity=K.intensity,G.shadowBias=K.bias,G.shadowNormalBias=K.normalBias,G.shadowRadius=K.radius,G.shadowMapSize=K.mapSize,G.shadowCameraNear=K.camera.near,G.shadowCameraFar=K.camera.far,i.pointShadow[m]=G,i.pointShadowMap[m]=X,i.pointShadowMatrix[m]=P.shadow.matrix,M++}i.point[m]=z,m++}else if(P.isHemisphereLight){const z=t.get(P);z.skyColor.copy(P.color).multiplyScalar(I),z.groundColor.copy(P.groundColor).multiplyScalar(I),i.hemi[f]=z,f++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=p;const A=i.hash;(A.directionalLength!==u||A.pointLength!==m||A.spotLength!==v||A.rectAreaLength!==g||A.hemiLength!==f||A.numDirectionalShadows!==_||A.numPointShadows!==M||A.numSpotShadows!==x||A.numSpotMaps!==C||A.numLightProbes!==T)&&(i.directional.length=u,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=f,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=x+C-y,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=T,A.directionalLength=u,A.pointLength=m,A.spotLength=v,A.rectAreaLength=g,A.hemiLength=f,A.numDirectionalShadows=_,A.numPointShadows=M,A.numSpotShadows=x,A.numSpotMaps=C,A.numLightProbes=T,i.version=jm++)}function l(c,d){let h=0,p=0,u=0,m=0,v=0;const g=d.matrixWorldInverse;for(let f=0,_=c.length;f<_;f++){const M=c[f];if(M.isDirectionalLight){const x=i.directional[h];x.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(a),x.direction.transformDirection(g),h++}else if(M.isSpotLight){const x=i.spot[u];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),x.direction.sub(a),x.direction.transformDirection(g),u++}else if(M.isRectAreaLight){const x=i.rectArea[m];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),r.identity(),s.copy(M.matrixWorld),s.premultiply(g),r.extractRotation(s),x.halfWidth.set(M.width*.5,0,0),x.halfHeight.set(0,M.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),m++}else if(M.isPointLight){const x=i.point[p];x.position.setFromMatrixPosition(M.matrixWorld),x.position.applyMatrix4(g),p++}else if(M.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(M.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:i}}function Wl(n){const t=new Qm(n),e=[],i=[];function a(d){c.camera=d,e.length=0,i.length=0}function s(d){e.push(d)}function r(d){i.push(d)}function o(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:a,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:r}}function t0(n){let t=new WeakMap;function e(a,s=0){const r=t.get(a);let o;return r===void 0?(o=new Wl(n),t.set(a,[o])):s>=r.length?(o=new Wl(n),r.push(o)):o=r[s],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class e0 extends Hn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class n0 extends Hn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const i0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function s0(n,t,e){let i=new Bo;const a=new W,s=new W,r=new ve,o=new e0({depthPacking:Ud}),l=new n0,c={},d=e.maxTextureSize,h={[ii]:Ze,[Ze]:ii,[le]:le},p=new Ee({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:i0,fragmentShader:a0}),u=p.clone();u.defines.HORIZONTAL_PASS=1;const m=new be;m.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new j(m,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yc;let f=this.type;this.render=function(y,T,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;const b=n.getRenderTarget(),S=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Ue),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const I=f!==Fn&&this.type===Fn,F=f===Fn&&this.type!==Fn;for(let X=0,z=y.length;X<z;X++){const K=y[X],G=K.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;a.copy(G.mapSize);const nt=G.getFrameExtents();if(a.multiply(nt),s.copy(G.mapSize),(a.x>d||a.y>d)&&(a.x>d&&(s.x=Math.floor(d/nt.x),a.x=s.x*nt.x,G.mapSize.x=s.x),a.y>d&&(s.y=Math.floor(d/nt.y),a.y=s.y*nt.y,G.mapSize.y=s.y)),G.map===null||I===!0||F===!0){const V=this.type!==Fn?{minFilter:je,magFilter:je}:{};G.map!==null&&G.map.dispose(),G.map=new Je(a.x,a.y,V),G.map.texture.name=K.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();const st=G.getViewportCount();for(let V=0;V<st;V++){const rt=G.getViewport(V);r.set(s.x*rt.x,s.y*rt.y,s.x*rt.z,s.y*rt.w),L.viewport(r),G.updateMatrices(K,V),i=G.getFrustum(),x(T,A,G.camera,K,this.type)}G.isPointLightShadow!==!0&&this.type===Fn&&_(G,A),G.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(b,S,P)};function _(y,T){const A=t.update(v);p.defines.VSM_SAMPLES!==y.blurSamples&&(p.defines.VSM_SAMPLES=y.blurSamples,u.defines.VSM_SAMPLES=y.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new Je(a.x,a.y)),p.uniforms.shadow_pass.value=y.map.texture,p.uniforms.resolution.value=y.mapSize,p.uniforms.radius.value=y.radius,n.setRenderTarget(y.mapPass),n.clear(),n.renderBufferDirect(T,null,A,p,v,null),u.uniforms.shadow_pass.value=y.mapPass.texture,u.uniforms.resolution.value=y.mapSize,u.uniforms.radius.value=y.radius,n.setRenderTarget(y.map),n.clear(),n.renderBufferDirect(T,null,A,u,v,null)}function M(y,T,A,b){let S=null;const P=A.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(P!==void 0)S=P;else if(S=A.isPointLight===!0?l:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const L=S.uuid,I=T.uuid;let F=c[L];F===void 0&&(F={},c[L]=F);let X=F[I];X===void 0&&(X=S.clone(),F[I]=X,T.addEventListener("dispose",C)),S=X}if(S.visible=T.visible,S.wireframe=T.wireframe,b===Fn?S.side=T.shadowSide!==null?T.shadowSide:T.side:S.side=T.shadowSide!==null?T.shadowSide:h[T.side],S.alphaMap=T.alphaMap,S.alphaTest=T.alphaTest,S.map=T.map,S.clipShadows=T.clipShadows,S.clippingPlanes=T.clippingPlanes,S.clipIntersection=T.clipIntersection,S.displacementMap=T.displacementMap,S.displacementScale=T.displacementScale,S.displacementBias=T.displacementBias,S.wireframeLinewidth=T.wireframeLinewidth,S.linewidth=T.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const L=n.properties.get(S);L.light=A}return S}function x(y,T,A,b,S){if(y.visible===!1)return;if(y.layers.test(T.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&S===Fn)&&(!y.frustumCulled||i.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,y.matrixWorld);const I=t.update(y),F=y.material;if(Array.isArray(F)){const X=I.groups;for(let z=0,K=X.length;z<K;z++){const G=X[z],nt=F[G.materialIndex];if(nt&&nt.visible){const st=M(y,nt,b,S);y.onBeforeShadow(n,y,T,A,I,st,G),n.renderBufferDirect(A,null,I,st,y,G),y.onAfterShadow(n,y,T,A,I,st,G)}}}else if(F.visible){const X=M(y,F,b,S);y.onBeforeShadow(n,y,T,A,I,X,null),n.renderBufferDirect(A,null,I,X,y,null),y.onAfterShadow(n,y,T,A,I,X,null)}}const L=y.children;for(let I=0,F=L.length;I<F;I++)x(L[I],T,A,b,S)}function C(y){y.target.removeEventListener("dispose",C);for(const A in c){const b=c[A],S=y.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const r0={[Or]:Br,[zr]:Hr,[Vr]:Wr,[ji]:Gr,[Br]:Or,[Hr]:zr,[Wr]:Vr,[Gr]:ji};function o0(n,t){function e(){let N=!1;const pt=new ve;let Z=null;const at=new ve(0,0,0,0);return{setMask:function(yt){Z!==yt&&!N&&(n.colorMask(yt,yt,yt,yt),Z=yt)},setLocked:function(yt){N=yt},setClear:function(yt,_t,Xt,we,Te){Te===!0&&(yt*=we,_t*=we,Xt*=we),pt.set(yt,_t,Xt,we),at.equals(pt)===!1&&(n.clearColor(yt,_t,Xt,we),at.copy(pt))},reset:function(){N=!1,Z=null,at.set(-1,0,0,0)}}}function i(){let N=!1,pt=!1,Z=null,at=null,yt=null;return{setReversed:function(_t){if(pt!==_t){const Xt=t.get("EXT_clip_control");pt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);const we=yt;yt=null,this.setClear(we)}pt=_t},getReversed:function(){return pt},setTest:function(_t){_t?tt(n.DEPTH_TEST):gt(n.DEPTH_TEST)},setMask:function(_t){Z!==_t&&!N&&(n.depthMask(_t),Z=_t)},setFunc:function(_t){if(pt&&(_t=r0[_t]),at!==_t){switch(_t){case Or:n.depthFunc(n.NEVER);break;case Br:n.depthFunc(n.ALWAYS);break;case zr:n.depthFunc(n.LESS);break;case ji:n.depthFunc(n.LEQUAL);break;case Vr:n.depthFunc(n.EQUAL);break;case Gr:n.depthFunc(n.GEQUAL);break;case Hr:n.depthFunc(n.GREATER);break;case Wr:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}at=_t}},setLocked:function(_t){N=_t},setClear:function(_t){yt!==_t&&(pt&&(_t=1-_t),n.clearDepth(_t),yt=_t)},reset:function(){N=!1,Z=null,at=null,yt=null,pt=!1}}}function a(){let N=!1,pt=null,Z=null,at=null,yt=null,_t=null,Xt=null,we=null,Te=null;return{setTest:function(me){N||(me?tt(n.STENCIL_TEST):gt(n.STENCIL_TEST))},setMask:function(me){pt!==me&&!N&&(n.stencilMask(me),pt=me)},setFunc:function(me,an,pn){(Z!==me||at!==an||yt!==pn)&&(n.stencilFunc(me,an,pn),Z=me,at=an,yt=pn)},setOp:function(me,an,pn){(_t!==me||Xt!==an||we!==pn)&&(n.stencilOp(me,an,pn),_t=me,Xt=an,we=pn)},setLocked:function(me){N=me},setClear:function(me){Te!==me&&(n.clearStencil(me),Te=me)},reset:function(){N=!1,pt=null,Z=null,at=null,yt=null,_t=null,Xt=null,we=null,Te=null}}}const s=new e,r=new i,o=new a,l=new WeakMap,c=new WeakMap;let d={},h={},p=new WeakMap,u=[],m=null,v=!1,g=null,f=null,_=null,M=null,x=null,C=null,y=null,T=new It(0,0,0),A=0,b=!1,S=null,P=null,L=null,I=null,F=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,K=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=K>=1):G.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=K>=2);let nt=null,st={};const V=n.getParameter(n.SCISSOR_BOX),rt=n.getParameter(n.VIEWPORT),ut=new ve().fromArray(V),B=new ve().fromArray(rt);function et(N,pt,Z,at){const yt=new Uint8Array(4),_t=n.createTexture();n.bindTexture(N,_t),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Xt=0;Xt<Z;Xt++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(pt,0,n.RGBA,1,1,at,0,n.RGBA,n.UNSIGNED_BYTE,yt):n.texImage2D(pt+Xt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,yt);return _t}const dt={};dt[n.TEXTURE_2D]=et(n.TEXTURE_2D,n.TEXTURE_2D,1),dt[n.TEXTURE_CUBE_MAP]=et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[n.TEXTURE_2D_ARRAY]=et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),dt[n.TEXTURE_3D]=et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),tt(n.DEPTH_TEST),r.setFunc(ji),Kt(!1),Zt(Zo),tt(n.CULL_FACE),U(Ue);function tt(N){d[N]!==!0&&(n.enable(N),d[N]=!0)}function gt(N){d[N]!==!1&&(n.disable(N),d[N]=!1)}function Mt(N,pt){return h[N]!==pt?(n.bindFramebuffer(N,pt),h[N]=pt,N===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=pt),N===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=pt),!0):!1}function Et(N,pt){let Z=u,at=!1;if(N){Z=p.get(pt),Z===void 0&&(Z=[],p.set(pt,Z));const yt=N.textures;if(Z.length!==yt.length||Z[0]!==n.COLOR_ATTACHMENT0){for(let _t=0,Xt=yt.length;_t<Xt;_t++)Z[_t]=n.COLOR_ATTACHMENT0+_t;Z.length=yt.length,at=!0}}else Z[0]!==n.BACK&&(Z[0]=n.BACK,at=!0);at&&n.drawBuffers(Z)}function kt(N){return m!==N?(n.useProgram(N),m=N,!0):!1}const Wt={[Nn]:n.FUNC_ADD,[vd]:n.FUNC_SUBTRACT,[xd]:n.FUNC_REVERSE_SUBTRACT};Wt[_d]=n.MIN,Wt[Md]=n.MAX;const Gt={[Nr]:n.ZERO,[yd]:n.ONE,[Sd]:n.SRC_COLOR,[Ur]:n.SRC_ALPHA,[Td]:n.SRC_ALPHA_SATURATE,[bc]:n.DST_COLOR,[wc]:n.DST_ALPHA,[wd]:n.ONE_MINUS_SRC_COLOR,[kr]:n.ONE_MINUS_SRC_ALPHA,[Ed]:n.ONE_MINUS_DST_COLOR,[bd]:n.ONE_MINUS_DST_ALPHA,[Cd]:n.CONSTANT_COLOR,[Pd]:n.ONE_MINUS_CONSTANT_COLOR,[Ad]:n.CONSTANT_ALPHA,[Rd]:n.ONE_MINUS_CONSTANT_ALPHA};function U(N,pt,Z,at,yt,_t,Xt,we,Te,me){if(N===Ue){v===!0&&(gt(n.BLEND),v=!1);return}if(v===!1&&(tt(n.BLEND),v=!0),N!==Sc){if(N!==g||me!==b){if((f!==Nn||x!==Nn)&&(n.blendEquation(n.FUNC_ADD),f=Nn,x=Nn),me)switch(N){case xi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ra:n.blendFunc(n.ONE,n.ONE);break;case jo:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jo:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case xi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ra:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case jo:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jo:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}_=null,M=null,C=null,y=null,T.set(0,0,0),A=0,g=N,b=me}return}yt=yt||pt,_t=_t||Z,Xt=Xt||at,(pt!==f||yt!==x)&&(n.blendEquationSeparate(Wt[pt],Wt[yt]),f=pt,x=yt),(Z!==_||at!==M||_t!==C||Xt!==y)&&(n.blendFuncSeparate(Gt[Z],Gt[at],Gt[_t],Gt[Xt]),_=Z,M=at,C=_t,y=Xt),(we.equals(T)===!1||Te!==A)&&(n.blendColor(we.r,we.g,we.b,Te),T.copy(we),A=Te),g=N,b=!1}function de(N,pt){N.side===le?gt(n.CULL_FACE):tt(n.CULL_FACE);let Z=N.side===Ze;pt&&(Z=!Z),Kt(Z),N.blending===xi&&N.transparent===!1?U(Ue):U(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),r.setFunc(N.depthFunc),r.setTest(N.depthTest),r.setMask(N.depthWrite),s.setMask(N.colorWrite);const at=N.stencilWrite;o.setTest(at),at&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),he(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?tt(n.SAMPLE_ALPHA_TO_COVERAGE):gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Kt(N){S!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),S=N)}function Zt(N){N!==md?(tt(n.CULL_FACE),N!==P&&(N===Zo?n.cullFace(n.BACK):N===gd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):gt(n.CULL_FACE),P=N}function Nt(N){N!==L&&(z&&n.lineWidth(N),L=N)}function he(N,pt,Z){N?(tt(n.POLYGON_OFFSET_FILL),(I!==pt||F!==Z)&&(n.polygonOffset(pt,Z),I=pt,F=Z)):gt(n.POLYGON_OFFSET_FILL)}function Ft(N){N?tt(n.SCISSOR_TEST):gt(n.SCISSOR_TEST)}function D(N){N===void 0&&(N=n.TEXTURE0+X-1),nt!==N&&(n.activeTexture(N),nt=N)}function w(N,pt,Z){Z===void 0&&(nt===null?Z=n.TEXTURE0+X-1:Z=nt);let at=st[Z];at===void 0&&(at={type:void 0,texture:void 0},st[Z]=at),(at.type!==N||at.texture!==pt)&&(nt!==Z&&(n.activeTexture(Z),nt=Z),n.bindTexture(N,pt||dt[N]),at.type=N,at.texture=pt)}function H(){const N=st[nt];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function it(){try{n.compressedTexImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ot(){try{n.compressedTexImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Q(){try{n.texSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ct(){try{n.texSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ft(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function mt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function $t(){try{n.texStorage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ct(){try{n.texStorage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function bt(){try{n.texImage2D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ut(){try{n.texImage3D.apply(n,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Bt(N){ut.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),ut.copy(N))}function Tt(N){B.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),B.copy(N))}function te(N,pt){let Z=c.get(pt);Z===void 0&&(Z=new WeakMap,c.set(pt,Z));let at=Z.get(N);at===void 0&&(at=n.getUniformBlockIndex(pt,N.name),Z.set(N,at))}function Ot(N,pt){const at=c.get(pt).get(N);l.get(pt)!==at&&(n.uniformBlockBinding(pt,at,N.__bindingPointIndex),l.set(pt,at))}function se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},nt=null,st={},h={},p=new WeakMap,u=[],m=null,v=!1,g=null,f=null,_=null,M=null,x=null,C=null,y=null,T=new It(0,0,0),A=0,b=!1,S=null,P=null,L=null,I=null,F=null,ut.set(0,0,n.canvas.width,n.canvas.height),B.set(0,0,n.canvas.width,n.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:tt,disable:gt,bindFramebuffer:Mt,drawBuffers:Et,useProgram:kt,setBlending:U,setMaterial:de,setFlipSided:Kt,setCullFace:Zt,setLineWidth:Nt,setPolygonOffset:he,setScissorTest:Ft,activeTexture:D,bindTexture:w,unbindTexture:H,compressedTexImage2D:it,compressedTexImage3D:ot,texImage2D:bt,texImage3D:Ut,updateUBOMapping:te,uniformBlockBinding:Ot,texStorage2D:$t,texStorage3D:ct,texSubImage2D:Q,texSubImage3D:Ct,compressedTexSubImage2D:ft,compressedTexSubImage3D:mt,scissor:Bt,viewport:Tt,reset:se}}function $l(n,t,e,i){const a=l0(i);switch(e){case Nc:return n*t;case kc:return n*t;case Oc:return n*t*2;case Gs:return n*t/a.components*a.byteLength;case Lo:return n*t/a.components*a.byteLength;case Bc:return n*t*2/a.components*a.byteLength;case Io:return n*t*2/a.components*a.byteLength;case Uc:return n*t*3/a.components*a.byteLength;case yn:return n*t*4/a.components*a.byteLength;case Fo:return n*t*4/a.components*a.byteLength;case Ss:case ws:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case bs:case Es:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Yr:case Zr:return Math.max(n,16)*Math.max(t,8)/4;case qr:case Kr:return Math.max(n,8)*Math.max(t,8)/2;case jr:case Jr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Qr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case to:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case eo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case no:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case io:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ao:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case so:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case ro:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case oo:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case lo:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case co:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ho:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case uo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case po:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case fo:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Ts:case mo:case go:return Math.ceil(n/4)*Math.ceil(t/4)*16;case zc:case vo:return Math.ceil(n/4)*Math.ceil(t/4)*8;case xo:case _o:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function l0(n){switch(n){case Gn:case Lc:return{byteLength:1,components:1};case Da:case Ic:case nn:return{byteLength:2,components:1};case Ro:case Do:return{byteLength:2,components:4};case _i:case Ao:case Mn:return{byteLength:4,components:1};case Fc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function c0(n,t,e,i,a,s,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new W,d=new WeakMap;let h;const p=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,w){return u?new OffscreenCanvas(D,w):Is("canvas")}function v(D,w,H){let it=1;const ot=Ft(D);if((ot.width>H||ot.height>H)&&(it=H/Math.max(ot.width,ot.height)),it<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Q=Math.floor(it*ot.width),Ct=Math.floor(it*ot.height);h===void 0&&(h=m(Q,Ct));const ft=w?m(Q,Ct):h;return ft.width=Q,ft.height=Ct,ft.getContext("2d").drawImage(D,0,0,Q,Ct),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+Q+"x"+Ct+")."),ft}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),D;return D}function g(D){return D.generateMipmaps}function f(D){n.generateMipmap(D)}function _(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(D,w,H,it,ot=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Q=w;if(w===n.RED&&(H===n.FLOAT&&(Q=n.R32F),H===n.HALF_FLOAT&&(Q=n.R16F),H===n.UNSIGNED_BYTE&&(Q=n.R8)),w===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.R8UI),H===n.UNSIGNED_SHORT&&(Q=n.R16UI),H===n.UNSIGNED_INT&&(Q=n.R32UI),H===n.BYTE&&(Q=n.R8I),H===n.SHORT&&(Q=n.R16I),H===n.INT&&(Q=n.R32I)),w===n.RG&&(H===n.FLOAT&&(Q=n.RG32F),H===n.HALF_FLOAT&&(Q=n.RG16F),H===n.UNSIGNED_BYTE&&(Q=n.RG8)),w===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RG8UI),H===n.UNSIGNED_SHORT&&(Q=n.RG16UI),H===n.UNSIGNED_INT&&(Q=n.RG32UI),H===n.BYTE&&(Q=n.RG8I),H===n.SHORT&&(Q=n.RG16I),H===n.INT&&(Q=n.RG32I)),w===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RGB8UI),H===n.UNSIGNED_SHORT&&(Q=n.RGB16UI),H===n.UNSIGNED_INT&&(Q=n.RGB32UI),H===n.BYTE&&(Q=n.RGB8I),H===n.SHORT&&(Q=n.RGB16I),H===n.INT&&(Q=n.RGB32I)),w===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(Q=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(Q=n.RGBA16UI),H===n.UNSIGNED_INT&&(Q=n.RGBA32UI),H===n.BYTE&&(Q=n.RGBA8I),H===n.SHORT&&(Q=n.RGBA16I),H===n.INT&&(Q=n.RGBA32I)),w===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&(Q=n.RGB9_E5),w===n.RGBA){const Ct=ot?Hs:ce.getTransfer(it);H===n.FLOAT&&(Q=n.RGBA32F),H===n.HALF_FLOAT&&(Q=n.RGBA16F),H===n.UNSIGNED_BYTE&&(Q=Ct===_e?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(Q=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(Q=n.RGB5_A1)}return(Q===n.R16F||Q===n.R32F||Q===n.RG16F||Q===n.RG32F||Q===n.RGBA16F||Q===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function x(D,w){let H;return D?w===null||w===_i||w===Mi?H=n.DEPTH24_STENCIL8:w===Mn?H=n.DEPTH32F_STENCIL8:w===Da&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===_i||w===Mi?H=n.DEPTH_COMPONENT24:w===Mn?H=n.DEPTH_COMPONENT32F:w===Da&&(H=n.DEPTH_COMPONENT16),H}function C(D,w){return g(D)===!0||D.isFramebufferTexture&&D.minFilter!==je&&D.minFilter!==hn?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function y(D){const w=D.target;w.removeEventListener("dispose",y),A(w),w.isVideoTexture&&d.delete(w)}function T(D){const w=D.target;w.removeEventListener("dispose",T),S(w)}function A(D){const w=i.get(D);if(w.__webglInit===void 0)return;const H=D.source,it=p.get(H);if(it){const ot=it[w.__cacheKey];ot.usedTimes--,ot.usedTimes===0&&b(D),Object.keys(it).length===0&&p.delete(H)}i.remove(D)}function b(D){const w=i.get(D);n.deleteTexture(w.__webglTexture);const H=D.source,it=p.get(H);delete it[w.__cacheKey],r.memory.textures--}function S(D){const w=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(w.__webglFramebuffer[it]))for(let ot=0;ot<w.__webglFramebuffer[it].length;ot++)n.deleteFramebuffer(w.__webglFramebuffer[it][ot]);else n.deleteFramebuffer(w.__webglFramebuffer[it]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[it])}else{if(Array.isArray(w.__webglFramebuffer))for(let it=0;it<w.__webglFramebuffer.length;it++)n.deleteFramebuffer(w.__webglFramebuffer[it]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let it=0;it<w.__webglColorRenderbuffer.length;it++)w.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[it]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const H=D.textures;for(let it=0,ot=H.length;it<ot;it++){const Q=i.get(H[it]);Q.__webglTexture&&(n.deleteTexture(Q.__webglTexture),r.memory.textures--),i.remove(H[it])}i.remove(D)}let P=0;function L(){P=0}function I(){const D=P;return D>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+a.maxTextures),P+=1,D}function F(D){const w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function X(D,w){const H=i.get(D);if(D.isVideoTexture&&Nt(D),D.isRenderTargetTexture===!1&&D.version>0&&H.__version!==D.version){const it=D.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{B(H,D,w);return}}e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+w)}function z(D,w){const H=i.get(D);if(D.version>0&&H.__version!==D.version){B(H,D,w);return}e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+w)}function K(D,w){const H=i.get(D);if(D.version>0&&H.__version!==D.version){B(H,D,w);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+w)}function G(D,w){const H=i.get(D);if(D.version>0&&H.__version!==D.version){et(H,D,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+w)}const nt={[ta]:n.REPEAT,[kn]:n.CLAMP_TO_EDGE,[Xr]:n.MIRRORED_REPEAT},st={[je]:n.NEAREST,[Fd]:n.NEAREST_MIPMAP_NEAREST,[Va]:n.NEAREST_MIPMAP_LINEAR,[hn]:n.LINEAR,[Ys]:n.LINEAR_MIPMAP_NEAREST,[gi]:n.LINEAR_MIPMAP_LINEAR},V={[Od]:n.NEVER,[Wd]:n.ALWAYS,[Bd]:n.LESS,[Vc]:n.LEQUAL,[zd]:n.EQUAL,[Hd]:n.GEQUAL,[Vd]:n.GREATER,[Gd]:n.NOTEQUAL};function rt(D,w){if(w.type===Mn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===hn||w.magFilter===Ys||w.magFilter===Va||w.magFilter===gi||w.minFilter===hn||w.minFilter===Ys||w.minFilter===Va||w.minFilter===gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,nt[w.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,nt[w.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,nt[w.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,st[w.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,st[w.minFilter]),w.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,V[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===je||w.minFilter!==Va&&w.minFilter!==gi||w.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,a.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ut(D,w){let H=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",y));const it=w.source;let ot=p.get(it);ot===void 0&&(ot={},p.set(it,ot));const Q=F(w);if(Q!==D.__cacheKey){ot[Q]===void 0&&(ot[Q]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,H=!0),ot[Q].usedTimes++;const Ct=ot[D.__cacheKey];Ct!==void 0&&(ot[D.__cacheKey].usedTimes--,Ct.usedTimes===0&&b(w)),D.__cacheKey=Q,D.__webglTexture=ot[Q].texture}return H}function B(D,w,H){let it=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(it=n.TEXTURE_3D);const ot=ut(D,w),Q=w.source;e.bindTexture(it,D.__webglTexture,n.TEXTURE0+H);const Ct=i.get(Q);if(Q.version!==Ct.__version||ot===!0){e.activeTexture(n.TEXTURE0+H);const ft=ce.getPrimaries(ce.workingColorSpace),mt=w.colorSpace===bn?null:ce.getPrimaries(w.colorSpace),$t=w.colorSpace===bn||ft===mt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let ct=v(w.image,!1,a.maxTextureSize);ct=he(w,ct);const bt=s.convert(w.format,w.colorSpace),Ut=s.convert(w.type);let Bt=M(w.internalFormat,bt,Ut,w.colorSpace,w.isVideoTexture);rt(it,w);let Tt;const te=w.mipmaps,Ot=w.isVideoTexture!==!0,se=Ct.__version===void 0||ot===!0,N=Q.dataReady,pt=C(w,ct);if(w.isDepthTexture)Bt=x(w.format===yi,w.type),se&&(Ot?e.texStorage2D(n.TEXTURE_2D,1,Bt,ct.width,ct.height):e.texImage2D(n.TEXTURE_2D,0,Bt,ct.width,ct.height,0,bt,Ut,null));else if(w.isDataTexture)if(te.length>0){Ot&&se&&e.texStorage2D(n.TEXTURE_2D,pt,Bt,te[0].width,te[0].height);for(let Z=0,at=te.length;Z<at;Z++)Tt=te[Z],Ot?N&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,Tt.width,Tt.height,bt,Ut,Tt.data):e.texImage2D(n.TEXTURE_2D,Z,Bt,Tt.width,Tt.height,0,bt,Ut,Tt.data);w.generateMipmaps=!1}else Ot?(se&&e.texStorage2D(n.TEXTURE_2D,pt,Bt,ct.width,ct.height),N&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ct.width,ct.height,bt,Ut,ct.data)):e.texImage2D(n.TEXTURE_2D,0,Bt,ct.width,ct.height,0,bt,Ut,ct.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Ot&&se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,pt,Bt,te[0].width,te[0].height,ct.depth);for(let Z=0,at=te.length;Z<at;Z++)if(Tt=te[Z],w.format!==yn)if(bt!==null)if(Ot){if(N)if(w.layerUpdates.size>0){const yt=$l(Tt.width,Tt.height,w.format,w.type);for(const _t of w.layerUpdates){const Xt=Tt.data.subarray(_t*yt/Tt.data.BYTES_PER_ELEMENT,(_t+1)*yt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,_t,Tt.width,Tt.height,1,bt,Xt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,Tt.width,Tt.height,ct.depth,bt,Tt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Z,Bt,Tt.width,Tt.height,ct.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ot?N&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Z,0,0,0,Tt.width,Tt.height,ct.depth,bt,Ut,Tt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Z,Bt,Tt.width,Tt.height,ct.depth,0,bt,Ut,Tt.data)}else{Ot&&se&&e.texStorage2D(n.TEXTURE_2D,pt,Bt,te[0].width,te[0].height);for(let Z=0,at=te.length;Z<at;Z++)Tt=te[Z],w.format!==yn?bt!==null?Ot?N&&e.compressedTexSubImage2D(n.TEXTURE_2D,Z,0,0,Tt.width,Tt.height,bt,Tt.data):e.compressedTexImage2D(n.TEXTURE_2D,Z,Bt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ot?N&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,Tt.width,Tt.height,bt,Ut,Tt.data):e.texImage2D(n.TEXTURE_2D,Z,Bt,Tt.width,Tt.height,0,bt,Ut,Tt.data)}else if(w.isDataArrayTexture)if(Ot){if(se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,pt,Bt,ct.width,ct.height,ct.depth),N)if(w.layerUpdates.size>0){const Z=$l(ct.width,ct.height,w.format,w.type);for(const at of w.layerUpdates){const yt=ct.data.subarray(at*Z/ct.data.BYTES_PER_ELEMENT,(at+1)*Z/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,at,ct.width,ct.height,1,bt,Ut,yt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,bt,Ut,ct.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Bt,ct.width,ct.height,ct.depth,0,bt,Ut,ct.data);else if(w.isData3DTexture)Ot?(se&&e.texStorage3D(n.TEXTURE_3D,pt,Bt,ct.width,ct.height,ct.depth),N&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,bt,Ut,ct.data)):e.texImage3D(n.TEXTURE_3D,0,Bt,ct.width,ct.height,ct.depth,0,bt,Ut,ct.data);else if(w.isFramebufferTexture){if(se)if(Ot)e.texStorage2D(n.TEXTURE_2D,pt,Bt,ct.width,ct.height);else{let Z=ct.width,at=ct.height;for(let yt=0;yt<pt;yt++)e.texImage2D(n.TEXTURE_2D,yt,Bt,Z,at,0,bt,Ut,null),Z>>=1,at>>=1}}else if(te.length>0){if(Ot&&se){const Z=Ft(te[0]);e.texStorage2D(n.TEXTURE_2D,pt,Bt,Z.width,Z.height)}for(let Z=0,at=te.length;Z<at;Z++)Tt=te[Z],Ot?N&&e.texSubImage2D(n.TEXTURE_2D,Z,0,0,bt,Ut,Tt):e.texImage2D(n.TEXTURE_2D,Z,Bt,bt,Ut,Tt);w.generateMipmaps=!1}else if(Ot){if(se){const Z=Ft(ct);e.texStorage2D(n.TEXTURE_2D,pt,Bt,Z.width,Z.height)}N&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,bt,Ut,ct)}else e.texImage2D(n.TEXTURE_2D,0,Bt,bt,Ut,ct);g(w)&&f(it),Ct.__version=Q.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function et(D,w,H){if(w.image.length!==6)return;const it=ut(D,w),ot=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+H);const Q=i.get(ot);if(ot.version!==Q.__version||it===!0){e.activeTexture(n.TEXTURE0+H);const Ct=ce.getPrimaries(ce.workingColorSpace),ft=w.colorSpace===bn?null:ce.getPrimaries(w.colorSpace),mt=w.colorSpace===bn||Ct===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const $t=w.isCompressedTexture||w.image[0].isCompressedTexture,ct=w.image[0]&&w.image[0].isDataTexture,bt=[];for(let at=0;at<6;at++)!$t&&!ct?bt[at]=v(w.image[at],!0,a.maxCubemapSize):bt[at]=ct?w.image[at].image:w.image[at],bt[at]=he(w,bt[at]);const Ut=bt[0],Bt=s.convert(w.format,w.colorSpace),Tt=s.convert(w.type),te=M(w.internalFormat,Bt,Tt,w.colorSpace),Ot=w.isVideoTexture!==!0,se=Q.__version===void 0||it===!0,N=ot.dataReady;let pt=C(w,Ut);rt(n.TEXTURE_CUBE_MAP,w);let Z;if($t){Ot&&se&&e.texStorage2D(n.TEXTURE_CUBE_MAP,pt,te,Ut.width,Ut.height);for(let at=0;at<6;at++){Z=bt[at].mipmaps;for(let yt=0;yt<Z.length;yt++){const _t=Z[yt];w.format!==yn?Bt!==null?Ot?N&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,yt,0,0,_t.width,_t.height,Bt,_t.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,yt,te,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,yt,0,0,_t.width,_t.height,Bt,Tt,_t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,yt,te,_t.width,_t.height,0,Bt,Tt,_t.data)}}}else{if(Z=w.mipmaps,Ot&&se){Z.length>0&&pt++;const at=Ft(bt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,pt,te,at.width,at.height)}for(let at=0;at<6;at++)if(ct){Ot?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,bt[at].width,bt[at].height,Bt,Tt,bt[at].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,te,bt[at].width,bt[at].height,0,Bt,Tt,bt[at].data);for(let yt=0;yt<Z.length;yt++){const Xt=Z[yt].image[at].image;Ot?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,yt+1,0,0,Xt.width,Xt.height,Bt,Tt,Xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,yt+1,te,Xt.width,Xt.height,0,Bt,Tt,Xt.data)}}else{Ot?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Bt,Tt,bt[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,te,Bt,Tt,bt[at]);for(let yt=0;yt<Z.length;yt++){const _t=Z[yt];Ot?N&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,yt+1,0,0,Bt,Tt,_t.image[at]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+at,yt+1,te,Bt,Tt,_t.image[at])}}}g(w)&&f(n.TEXTURE_CUBE_MAP),Q.__version=ot.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function dt(D,w,H,it,ot,Q){const Ct=s.convert(H.format,H.colorSpace),ft=s.convert(H.type),mt=M(H.internalFormat,Ct,ft,H.colorSpace),$t=i.get(w),ct=i.get(H);if(ct.__renderTarget=w,!$t.__hasExternalTextures){const bt=Math.max(1,w.width>>Q),Ut=Math.max(1,w.height>>Q);ot===n.TEXTURE_3D||ot===n.TEXTURE_2D_ARRAY?e.texImage3D(ot,Q,mt,bt,Ut,w.depth,0,Ct,ft,null):e.texImage2D(ot,Q,mt,bt,Ut,0,Ct,ft,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),Zt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,ot,ct.__webglTexture,0,Kt(w)):(ot===n.TEXTURE_2D||ot>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ot<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,ot,ct.__webglTexture,Q),e.bindFramebuffer(n.FRAMEBUFFER,null)}function tt(D,w,H){if(n.bindRenderbuffer(n.RENDERBUFFER,D),w.depthBuffer){const it=w.depthTexture,ot=it&&it.isDepthTexture?it.type:null,Q=x(w.stencilBuffer,ot),Ct=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=Kt(w);Zt(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ft,Q,w.width,w.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ft,Q,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,Q,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ct,n.RENDERBUFFER,D)}else{const it=w.textures;for(let ot=0;ot<it.length;ot++){const Q=it[ot],Ct=s.convert(Q.format,Q.colorSpace),ft=s.convert(Q.type),mt=M(Q.internalFormat,Ct,ft,Q.colorSpace),$t=Kt(w);H&&Zt(w)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,$t,mt,w.width,w.height):Zt(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,$t,mt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,mt,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function gt(D,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const it=i.get(w.depthTexture);it.__renderTarget=w,(!it.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),X(w.depthTexture,0);const ot=it.__webglTexture,Q=Kt(w);if(w.depthTexture.format===Ki)Zt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ot,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ot,0);else if(w.depthTexture.format===yi)Zt(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ot,0,Q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ot,0);else throw new Error("Unknown depthTexture format")}function Mt(D){const w=i.get(D),H=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){const it=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),it){const ot=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,it.removeEventListener("dispose",ot)};it.addEventListener("dispose",ot),w.__depthDisposeCallback=ot}w.__boundDepthTexture=it}if(D.depthTexture&&!w.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");gt(w.__webglFramebuffer,D)}else if(H){w.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[it]),w.__webglDepthbuffer[it]===void 0)w.__webglDepthbuffer[it]=n.createRenderbuffer(),tt(w.__webglDepthbuffer[it],D,!1);else{const ot=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=w.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),tt(w.__webglDepthbuffer,D,!1);else{const it=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,ot)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Et(D,w,H){const it=i.get(D);w!==void 0&&dt(it.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Mt(D)}function kt(D){const w=D.texture,H=i.get(D),it=i.get(w);D.addEventListener("dispose",T);const ot=D.textures,Q=D.isWebGLCubeRenderTarget===!0,Ct=ot.length>1;if(Ct||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=w.version,r.memory.textures++),Q){H.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer[ft]=[];for(let mt=0;mt<w.mipmaps.length;mt++)H.__webglFramebuffer[ft][mt]=n.createFramebuffer()}else H.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){H.__webglFramebuffer=[];for(let ft=0;ft<w.mipmaps.length;ft++)H.__webglFramebuffer[ft]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Ct)for(let ft=0,mt=ot.length;ft<mt;ft++){const $t=i.get(ot[ft]);$t.__webglTexture===void 0&&($t.__webglTexture=n.createTexture(),r.memory.textures++)}if(D.samples>0&&Zt(D)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ft=0;ft<ot.length;ft++){const mt=ot[ft];H.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[ft]);const $t=s.convert(mt.format,mt.colorSpace),ct=s.convert(mt.type),bt=M(mt.internalFormat,$t,ct,mt.colorSpace,D.isXRRenderTarget===!0),Ut=Kt(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ut,bt,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,H.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),tt(H.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Q){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),rt(n.TEXTURE_CUBE_MAP,w);for(let ft=0;ft<6;ft++)if(w.mipmaps&&w.mipmaps.length>0)for(let mt=0;mt<w.mipmaps.length;mt++)dt(H.__webglFramebuffer[ft][mt],D,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,mt);else dt(H.__webglFramebuffer[ft],D,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);g(w)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ct){for(let ft=0,mt=ot.length;ft<mt;ft++){const $t=ot[ft],ct=i.get($t);e.bindTexture(n.TEXTURE_2D,ct.__webglTexture),rt(n.TEXTURE_2D,$t),dt(H.__webglFramebuffer,D,$t,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,0),g($t)&&f(n.TEXTURE_2D)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ft=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ft,it.__webglTexture),rt(ft,w),w.mipmaps&&w.mipmaps.length>0)for(let mt=0;mt<w.mipmaps.length;mt++)dt(H.__webglFramebuffer[mt],D,w,n.COLOR_ATTACHMENT0,ft,mt);else dt(H.__webglFramebuffer,D,w,n.COLOR_ATTACHMENT0,ft,0);g(w)&&f(ft),e.unbindTexture()}D.depthBuffer&&Mt(D)}function Wt(D){const w=D.textures;for(let H=0,it=w.length;H<it;H++){const ot=w[H];if(g(ot)){const Q=_(D),Ct=i.get(ot).__webglTexture;e.bindTexture(Q,Ct),f(Q),e.unbindTexture()}}}const Gt=[],U=[];function de(D){if(D.samples>0){if(Zt(D)===!1){const w=D.textures,H=D.width,it=D.height;let ot=n.COLOR_BUFFER_BIT;const Q=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ct=i.get(D),ft=w.length>1;if(ft)for(let mt=0;mt<w.length;mt++)e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let mt=0;mt<w.length;mt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ot|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ot|=n.STENCIL_BUFFER_BIT)),ft){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[mt]);const $t=i.get(w[mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,$t,0)}n.blitFramebuffer(0,0,H,it,0,0,H,it,ot,n.NEAREST),l===!0&&(Gt.length=0,U.length=0,Gt.push(n.COLOR_ATTACHMENT0+mt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(Gt.push(Q),U.push(Q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,U)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let mt=0;mt<w.length;mt++){e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,Ct.__webglColorRenderbuffer[mt]);const $t=i.get(w[mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ct.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,$t,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const w=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function Kt(D){return Math.min(a.maxSamples,D.samples)}function Zt(D){const w=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Nt(D){const w=r.render.frame;d.get(D)!==w&&(d.set(D,w),D.update())}function he(D,w){const H=D.colorSpace,it=D.format,ot=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||H!==ia&&H!==bn&&(ce.getTransfer(H)===_e?(it!==yn||ot!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),w}function Ft(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=L,this.setTexture2D=X,this.setTexture2DArray=z,this.setTexture3D=K,this.setTextureCube=G,this.rebindTextures=Et,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=Wt,this.updateMultisampleRenderTarget=de,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Zt}function d0(n,t){function e(i,a=bn){let s;const r=ce.getTransfer(a);if(i===Gn)return n.UNSIGNED_BYTE;if(i===Ro)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Do)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Fc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Lc)return n.BYTE;if(i===Ic)return n.SHORT;if(i===Da)return n.UNSIGNED_SHORT;if(i===Ao)return n.INT;if(i===_i)return n.UNSIGNED_INT;if(i===Mn)return n.FLOAT;if(i===nn)return n.HALF_FLOAT;if(i===Nc)return n.ALPHA;if(i===Uc)return n.RGB;if(i===yn)return n.RGBA;if(i===kc)return n.LUMINANCE;if(i===Oc)return n.LUMINANCE_ALPHA;if(i===Ki)return n.DEPTH_COMPONENT;if(i===yi)return n.DEPTH_STENCIL;if(i===Gs)return n.RED;if(i===Lo)return n.RED_INTEGER;if(i===Bc)return n.RG;if(i===Io)return n.RG_INTEGER;if(i===Fo)return n.RGBA_INTEGER;if(i===Ss||i===ws||i===bs||i===Es)if(r===_e)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ss)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ws)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===bs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Es)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ss)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ws)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===bs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Es)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===qr||i===Yr||i===Kr||i===Zr)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===qr)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yr)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Kr)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Zr)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===jr||i===Jr||i===Qr)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===jr||i===Jr)return r===_e?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Qr)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===to||i===eo||i===no||i===io||i===ao||i===so||i===ro||i===oo||i===lo||i===co||i===ho||i===uo||i===po||i===fo)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===to)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===eo)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===no)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===io)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ao)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===so)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ro)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===oo)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===lo)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===co)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ho)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===uo)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===po)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===fo)return r===_e?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ts||i===mo||i===go)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Ts)return r===_e?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===go)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zc||i===vo||i===xo||i===_o)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ts)return s.COMPRESSED_RED_RGTC1_EXT;if(i===vo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===xo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_o)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Mi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class h0 extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ie extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}}const u0={type:"move"};class yr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let a=null,s=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,i),f=this._getHandJoint(c,v);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=d.position.distanceTo(h.position),u=.02,m=.005;c.inputState.pinching&&p>u+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=u-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(a=e.getPose(t.targetRaySpace,i),a===null&&s!==null&&(a=s),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(u0)))}return o!==null&&(o.visible=a!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new ie;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const p0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,f0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class m0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const a=new He,s=t.properties.get(a);s.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=a}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Ee({vertexShader:p0,fragmentShader:f0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new j(new Vn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class g0 extends aa{constructor(t,e){super();const i=this;let a=null,s=1,r=null,o="local-floor",l=1,c=null,d=null,h=null,p=null,u=null,m=null;const v=new m0,g=e.getContextAttributes();let f=null,_=null;const M=[],x=[],C=new W;let y=null;const T=new en;T.viewport=new ve;const A=new en;A.viewport=new ve;const b=[T,A],S=new h0;let P=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let et=M[B];return et===void 0&&(et=new yr,M[B]=et),et.getTargetRaySpace()},this.getControllerGrip=function(B){let et=M[B];return et===void 0&&(et=new yr,M[B]=et),et.getGripSpace()},this.getHand=function(B){let et=M[B];return et===void 0&&(et=new yr,M[B]=et),et.getHandSpace()};function I(B){const et=x.indexOf(B.inputSource);if(et===-1)return;const dt=M[et];dt!==void 0&&(dt.update(B.inputSource,B.frame,c||r),dt.dispatchEvent({type:B.type,data:B.inputSource}))}function F(){a.removeEventListener("select",I),a.removeEventListener("selectstart",I),a.removeEventListener("selectend",I),a.removeEventListener("squeeze",I),a.removeEventListener("squeezestart",I),a.removeEventListener("squeezeend",I),a.removeEventListener("end",F),a.removeEventListener("inputsourceschange",X);for(let B=0;B<M.length;B++){const et=x[B];et!==null&&(x[B]=null,M[B].disconnect(et))}P=null,L=null,v.reset(),t.setRenderTarget(f),u=null,p=null,h=null,a=null,_=null,ut.stop(),i.isPresenting=!1,t.setPixelRatio(y),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){s=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){o=B,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return a},this.setSession=async function(B){if(a=B,a!==null){if(f=t.getRenderTarget(),a.addEventListener("select",I),a.addEventListener("selectstart",I),a.addEventListener("selectend",I),a.addEventListener("squeeze",I),a.addEventListener("squeezestart",I),a.addEventListener("squeezeend",I),a.addEventListener("end",F),a.addEventListener("inputsourceschange",X),g.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(C),a.renderState.layers===void 0){const et={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(a,e,et),a.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),_=new Je(u.framebufferWidth,u.framebufferHeight,{format:yn,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let et=null,dt=null,tt=null;g.depth&&(tt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=g.stencil?yi:Ki,dt=g.stencil?Mi:_i);const gt={colorFormat:e.RGBA8,depthFormat:tt,scaleFactor:s};h=new XRWebGLBinding(a,e),p=h.createProjectionLayer(gt),a.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),_=new Je(p.textureWidth,p.textureHeight,{format:yn,type:Gn,depthTexture:new Go(p.textureWidth,p.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await a.requestReferenceSpace(o),ut.setContext(a),ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function X(B){for(let et=0;et<B.removed.length;et++){const dt=B.removed[et],tt=x.indexOf(dt);tt>=0&&(x[tt]=null,M[tt].disconnect(dt))}for(let et=0;et<B.added.length;et++){const dt=B.added[et];let tt=x.indexOf(dt);if(tt===-1){for(let Mt=0;Mt<M.length;Mt++)if(Mt>=x.length){x.push(dt),tt=Mt;break}else if(x[Mt]===null){x[Mt]=dt,tt=Mt;break}if(tt===-1)break}const gt=M[tt];gt&&gt.connect(dt)}}const z=new R,K=new R;function G(B,et,dt){z.setFromMatrixPosition(et.matrixWorld),K.setFromMatrixPosition(dt.matrixWorld);const tt=z.distanceTo(K),gt=et.projectionMatrix.elements,Mt=dt.projectionMatrix.elements,Et=gt[14]/(gt[10]-1),kt=gt[14]/(gt[10]+1),Wt=(gt[9]+1)/gt[5],Gt=(gt[9]-1)/gt[5],U=(gt[8]-1)/gt[0],de=(Mt[8]+1)/Mt[0],Kt=Et*U,Zt=Et*de,Nt=tt/(-U+de),he=Nt*-U;if(et.matrixWorld.decompose(B.position,B.quaternion,B.scale),B.translateX(he),B.translateZ(Nt),B.matrixWorld.compose(B.position,B.quaternion,B.scale),B.matrixWorldInverse.copy(B.matrixWorld).invert(),gt[10]===-1)B.projectionMatrix.copy(et.projectionMatrix),B.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const Ft=Et+Nt,D=kt+Nt,w=Kt-he,H=Zt+(tt-he),it=Wt*kt/D*Ft,ot=Gt*kt/D*Ft;B.projectionMatrix.makePerspective(w,H,it,ot,Ft,D),B.projectionMatrixInverse.copy(B.projectionMatrix).invert()}}function nt(B,et){et===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(et.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(a===null)return;let et=B.near,dt=B.far;v.texture!==null&&(v.depthNear>0&&(et=v.depthNear),v.depthFar>0&&(dt=v.depthFar)),S.near=A.near=T.near=et,S.far=A.far=T.far=dt,(P!==S.near||L!==S.far)&&(a.updateRenderState({depthNear:S.near,depthFar:S.far}),P=S.near,L=S.far),T.layers.mask=B.layers.mask|2,A.layers.mask=B.layers.mask|4,S.layers.mask=T.layers.mask|A.layers.mask;const tt=B.parent,gt=S.cameras;nt(S,tt);for(let Mt=0;Mt<gt.length;Mt++)nt(gt[Mt],tt);gt.length===2?G(S,T,A):S.projectionMatrix.copy(T.projectionMatrix),st(B,S,tt)};function st(B,et,dt){dt===null?B.matrix.copy(et.matrixWorld):(B.matrix.copy(dt.matrixWorld),B.matrix.invert(),B.matrix.multiply(et.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(et.projectionMatrix),B.projectionMatrixInverse.copy(et.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=La*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(p===null&&u===null))return l},this.setFoveation=function(B){l=B,p!==null&&(p.fixedFoveation=B),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=B)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let V=null;function rt(B,et){if(d=et.getViewerPose(c||r),m=et,d!==null){const dt=d.views;u!==null&&(t.setRenderTargetFramebuffer(_,u.framebuffer),t.setRenderTarget(_));let tt=!1;dt.length!==S.cameras.length&&(S.cameras.length=0,tt=!0);for(let Mt=0;Mt<dt.length;Mt++){const Et=dt[Mt];let kt=null;if(u!==null)kt=u.getViewport(Et);else{const Gt=h.getViewSubImage(p,Et);kt=Gt.viewport,Mt===0&&(t.setRenderTargetTextures(_,Gt.colorTexture,p.ignoreDepthValues?void 0:Gt.depthStencilTexture),t.setRenderTarget(_))}let Wt=b[Mt];Wt===void 0&&(Wt=new en,Wt.layers.enable(Mt),Wt.viewport=new ve,b[Mt]=Wt),Wt.matrix.fromArray(Et.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Et.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(kt.x,kt.y,kt.width,kt.height),Mt===0&&(S.matrix.copy(Wt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),tt===!0&&S.cameras.push(Wt)}const gt=a.enabledFeatures;if(gt&&gt.includes("depth-sensing")){const Mt=h.getDepthInformation(dt[0]);Mt&&Mt.isValid&&Mt.texture&&v.init(t,Mt,a.renderState)}}for(let dt=0;dt<M.length;dt++){const tt=x[dt],gt=M[dt];tt!==null&&gt!==void 0&&gt.update(tt,et,c||r)}V&&V(B,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),m=null}const ut=new jc;ut.setAnimationLoop(rt),this.setAnimationLoop=function(B){V=B},this.dispose=function(){}}}const ui=new Pn,v0=new ae;function x0(n,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,Yc(n)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function a(g,f,_,M,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(g,f):f.isMeshToonMaterial?(s(g,f),h(g,f)):f.isMeshPhongMaterial?(s(g,f),d(g,f)):f.isMeshStandardMaterial?(s(g,f),p(g,f),f.isMeshPhysicalMaterial&&u(g,f,x)):f.isMeshMatcapMaterial?(s(g,f),m(g,f)):f.isMeshDepthMaterial?s(g,f):f.isMeshDistanceMaterial?(s(g,f),v(g,f)):f.isMeshNormalMaterial?s(g,f):f.isLineBasicMaterial?(r(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,_,M):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Ze&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Ze&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const _=t.get(f),M=_.envMap,x=_.envMapRotation;M&&(g.envMap.value=M,ui.copy(x),ui.x*=-1,ui.y*=-1,ui.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),g.envMapRotation.value.setFromMatrix4(v0.makeRotationFromEuler(ui)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function r(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,_,M){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*_,g.scale.value=M*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function d(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function h(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function p(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function u(g,f,_){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ze&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function v(g,f){const _=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function _0(n,t,e,i){let a={},s={},r=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,M){const x=M.program;i.uniformBlockBinding(_,x)}function c(_,M){let x=a[_.id];x===void 0&&(m(_),x=d(_),a[_.id]=x,_.addEventListener("dispose",g));const C=M.program;i.updateUBOMapping(_,C);const y=t.render.frame;s[_.id]!==y&&(p(_),s[_.id]=y)}function d(_){const M=h();_.__bindingPointIndex=M;const x=n.createBuffer(),C=_.__size,y=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,C,y),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,x),x}function h(){for(let _=0;_<o;_++)if(r.indexOf(_)===-1)return r.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){const M=a[_.id],x=_.uniforms,C=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let y=0,T=x.length;y<T;y++){const A=Array.isArray(x[y])?x[y]:[x[y]];for(let b=0,S=A.length;b<S;b++){const P=A[b];if(u(P,y,b,C)===!0){const L=P.__offset,I=Array.isArray(P.value)?P.value:[P.value];let F=0;for(let X=0;X<I.length;X++){const z=I[X],K=v(z);typeof z=="number"||typeof z=="boolean"?(P.__data[0]=z,n.bufferSubData(n.UNIFORM_BUFFER,L+F,P.__data)):z.isMatrix3?(P.__data[0]=z.elements[0],P.__data[1]=z.elements[1],P.__data[2]=z.elements[2],P.__data[3]=0,P.__data[4]=z.elements[3],P.__data[5]=z.elements[4],P.__data[6]=z.elements[5],P.__data[7]=0,P.__data[8]=z.elements[6],P.__data[9]=z.elements[7],P.__data[10]=z.elements[8],P.__data[11]=0):(z.toArray(P.__data,F),F+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,P.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(_,M,x,C){const y=_.value,T=M+"_"+x;if(C[T]===void 0)return typeof y=="number"||typeof y=="boolean"?C[T]=y:C[T]=y.clone(),!0;{const A=C[T];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return C[T]=y,!0}else if(A.equals(y)===!1)return A.copy(y),!0}return!1}function m(_){const M=_.uniforms;let x=0;const C=16;for(let T=0,A=M.length;T<A;T++){const b=Array.isArray(M[T])?M[T]:[M[T]];for(let S=0,P=b.length;S<P;S++){const L=b[S],I=Array.isArray(L.value)?L.value:[L.value];for(let F=0,X=I.length;F<X;F++){const z=I[F],K=v(z),G=x%C,nt=G%K.boundary,st=G+nt;x+=nt,st!==0&&C-st<K.storage&&(x+=C-st),L.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=K.storage}}}const y=x%C;return y>0&&(x+=C-y),_.__size=x,_.__cache={},this}function v(_){const M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function g(_){const M=_.target;M.removeEventListener("dispose",g);const x=r.indexOf(M.__bindingPointIndex);r.splice(x,1),n.deleteBuffer(a[M.id]),delete a[M.id],delete s[M.id]}function f(){for(const _ in a)n.deleteBuffer(a[_]);r=[],a={},s={}}return{bind:l,update:c,dispose:f}}class M0{constructor(t={}){const{canvas:e=lh(),context:i=null,depth:a=!0,stencil:s=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=r;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,f=null;const _=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ne,this.toneMapping=ni,this.toneMappingExposure=1;const x=this;let C=!1,y=0,T=0,A=null,b=-1,S=null;const P=new ve,L=new ve;let I=null;const F=new It(0);let X=0,z=e.width,K=e.height,G=1,nt=null,st=null;const V=new ve(0,0,z,K),rt=new ve(0,0,z,K);let ut=!1;const B=new Bo;let et=!1,dt=!1;const tt=new ae,gt=new ae,Mt=new R,Et=new ve,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Wt=!1;function Gt(){return A===null?G:1}let U=i;function de(E,k){return e.getContext(E,k)}try{const E={alpha:!0,depth:a,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${To}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",_t,!1),U===null){const k="webgl2";if(U=de(k,E),U===null)throw de(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Kt,Zt,Nt,he,Ft,D,w,H,it,ot,Q,Ct,ft,mt,$t,ct,bt,Ut,Bt,Tt,te,Ot,se,N;function pt(){Kt=new Ef(U),Kt.init(),Ot=new d0(U,Kt),Zt=new _f(U,Kt,t,Ot),Nt=new o0(U,Kt),Zt.reverseDepthBuffer&&p&&Nt.buffers.depth.setReversed(!0),he=new Pf(U),Ft=new Xm,D=new c0(U,Kt,Nt,Ft,Zt,Ot,he),w=new yf(x),H=new bf(x),it=new Fh(U),se=new vf(U,it),ot=new Tf(U,it,he,se),Q=new Rf(U,ot,it,he),Bt=new Af(U,Zt,D),ct=new Mf(Ft),Ct=new $m(x,w,H,Kt,Zt,se,ct),ft=new x0(x,Ft),mt=new Ym,$t=new t0(Kt),Ut=new gf(x,w,H,Nt,Q,u,l),bt=new s0(x,Q,Zt),N=new _0(U,he,Zt,Nt),Tt=new xf(U,Kt,he),te=new Cf(U,Kt,he),he.programs=Ct.programs,x.capabilities=Zt,x.extensions=Kt,x.properties=Ft,x.renderLists=mt,x.shadowMap=bt,x.state=Nt,x.info=he}pt();const Z=new g0(x,U);this.xr=Z,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const E=Kt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Kt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(E){E!==void 0&&(G=E,this.setSize(z,K,!1))},this.getSize=function(E){return E.set(z,K)},this.setSize=function(E,k,$=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=E,K=k,e.width=Math.floor(E*G),e.height=Math.floor(k*G),$===!0&&(e.style.width=E+"px",e.style.height=k+"px"),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(z*G,K*G).floor()},this.setDrawingBufferSize=function(E,k,$){z=E,K=k,G=$,e.width=Math.floor(E*$),e.height=Math.floor(k*$),this.setViewport(0,0,E,k)},this.getCurrentViewport=function(E){return E.copy(P)},this.getViewport=function(E){return E.copy(V)},this.setViewport=function(E,k,$,q){E.isVector4?V.set(E.x,E.y,E.z,E.w):V.set(E,k,$,q),Nt.viewport(P.copy(V).multiplyScalar(G).round())},this.getScissor=function(E){return E.copy(rt)},this.setScissor=function(E,k,$,q){E.isVector4?rt.set(E.x,E.y,E.z,E.w):rt.set(E,k,$,q),Nt.scissor(L.copy(rt).multiplyScalar(G).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(E){Nt.setScissorTest(ut=E)},this.setOpaqueSort=function(E){nt=E},this.setTransparentSort=function(E){st=E},this.getClearColor=function(E){return E.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor.apply(Ut,arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha.apply(Ut,arguments)},this.clear=function(E=!0,k=!0,$=!0){let q=0;if(E){let O=!1;if(A!==null){const ht=A.texture.format;O=ht===Fo||ht===Io||ht===Lo}if(O){const ht=A.texture.type,xt=ht===Gn||ht===_i||ht===Da||ht===Mi||ht===Ro||ht===Do,At=Ut.getClearColor(),Rt=Ut.getClearAlpha(),Ht=At.r,qt=At.g,Lt=At.b;xt?(m[0]=Ht,m[1]=qt,m[2]=Lt,m[3]=Rt,U.clearBufferuiv(U.COLOR,0,m)):(v[0]=Ht,v[1]=qt,v[2]=Lt,v[3]=Rt,U.clearBufferiv(U.COLOR,0,v))}else q|=U.COLOR_BUFFER_BIT}k&&(q|=U.DEPTH_BUFFER_BIT),$&&(q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),mt.dispose(),$t.dispose(),Ft.dispose(),w.dispose(),H.dispose(),Q.dispose(),se.dispose(),N.dispose(),Ct.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Na),Z.removeEventListener("sessionend",We),Qe.stop()};function at(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const E=he.autoReset,k=bt.enabled,$=bt.autoUpdate,q=bt.needsUpdate,O=bt.type;pt(),he.autoReset=E,bt.enabled=k,bt.autoUpdate=$,bt.needsUpdate=q,bt.type=O}function _t(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Xt(E){const k=E.target;k.removeEventListener("dispose",Xt),we(k)}function we(E){Te(E),Ft.remove(E)}function Te(E){const k=Ft.get(E).programs;k!==void 0&&(k.forEach(function($){Ct.releaseProgram($)}),E.isShaderMaterial&&Ct.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,$,q,O,ht){k===null&&(k=kt);const xt=O.isMesh&&O.matrixWorld.determinant()<0,At=la(E,k,$,q,O);Nt.setMaterial(q,xt);let Rt=$.index,Ht=1;if(q.wireframe===!0){if(Rt=ot.getWireframeAttribute($),Rt===void 0)return;Ht=2}const qt=$.drawRange,Lt=$.attributes.position;let re=qt.start*Ht,Qt=(qt.start+qt.count)*Ht;ht!==null&&(re=Math.max(re,ht.start*Ht),Qt=Math.min(Qt,(ht.start+ht.count)*Ht)),Rt!==null?(re=Math.max(re,0),Qt=Math.min(Qt,Rt.count)):Lt!=null&&(re=Math.max(re,0),Qt=Math.min(Qt,Lt.count));const ye=Qt-re;if(ye<0||ye===1/0)return;se.setup(O,q,At,$,Rt);let Oe,oe=Tt;if(Rt!==null&&(Oe=it.get(Rt),oe=te,oe.setIndex(Oe)),O.isMesh)q.wireframe===!0?(Nt.setLineWidth(q.wireframeLinewidth*Gt()),oe.setMode(U.LINES)):oe.setMode(U.TRIANGLES);else if(O.isLine){let Pt=q.linewidth;Pt===void 0&&(Pt=1),Nt.setLineWidth(Pt*Gt()),O.isLineSegments?oe.setMode(U.LINES):O.isLineLoop?oe.setMode(U.LINE_LOOP):oe.setMode(U.LINE_STRIP)}else O.isPoints?oe.setMode(U.POINTS):O.isSprite&&oe.setMode(U.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)oe.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Kt.get("WEBGL_multi_draw"))oe.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Pt=O._multiDrawStarts,$e=O._multiDrawCounts,ue=O._multiDrawCount,sn=Rt?it.get(Rt).bytesPerElement:1,si=Ft.get(q).currentProgram.getUniforms();for(let Be=0;Be<ue;Be++)si.setValue(U,"_gl_DrawID",Be),oe.render(Pt[Be]/sn,$e[Be])}else if(O.isInstancedMesh)oe.renderInstances(re,ye,O.count);else if($.isInstancedBufferGeometry){const Pt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,$e=Math.min($.instanceCount,Pt);oe.renderInstances(re,ye,$e)}else oe.render(re,ye)};function me(E,k,$){E.transparent===!0&&E.side===le&&E.forceSinglePass===!1?(E.side=Ze,E.needsUpdate=!0,Xn(E,k,$),E.side=ii,E.needsUpdate=!0,Xn(E,k,$),E.side=le):Xn(E,k,$)}this.compile=function(E,k,$=null){$===null&&($=E),f=$t.get($),f.init(k),M.push(f),$.traverseVisible(function(O){O.isLight&&O.layers.test(k.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),E!==$&&E.traverseVisible(function(O){O.isLight&&O.layers.test(k.layers)&&(f.pushLight(O),O.castShadow&&f.pushShadow(O))}),f.setupLights();const q=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ht=O.material;if(ht)if(Array.isArray(ht))for(let xt=0;xt<ht.length;xt++){const At=ht[xt];me(At,$,O),q.add(At)}else me(ht,$,O),q.add(ht)}),M.pop(),f=null,q},this.compileAsync=function(E,k,$=null){const q=this.compile(E,k,$);return new Promise(O=>{function ht(){if(q.forEach(function(xt){Ft.get(xt).currentProgram.isReady()&&q.delete(xt)}),q.size===0){O(E);return}setTimeout(ht,10)}Kt.get("KHR_parallel_shader_compile")!==null?ht():setTimeout(ht,10)})};let an=null;function pn(E){an&&an(E)}function Na(){Qe.stop()}function We(){Qe.start()}const Qe=new jc;Qe.setAnimationLoop(pn),typeof self<"u"&&Qe.setContext(self),this.setAnimationLoop=function(E){an=E,Z.setAnimationLoop(E),E===null?Qe.stop():Qe.start()},Z.addEventListener("sessionstart",Na),Z.addEventListener("sessionend",We),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(k),k=Z.getCamera()),E.isScene===!0&&E.onBeforeRender(x,E,k,A),f=$t.get(E,M.length),f.init(k),M.push(f),gt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),B.setFromProjectionMatrix(gt),dt=this.localClippingEnabled,et=ct.init(this.clippingPlanes,dt),g=mt.get(E,_.length),g.init(),_.push(g),Z.enabled===!0&&Z.isPresenting===!0){const ht=x.xr.getDepthSensingMesh();ht!==null&&$n(ht,k,-1/0,x.sortObjects)}$n(E,k,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(nt,st),Wt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Wt&&Ut.addToRenderList(g,E),this.info.render.frame++,et===!0&&ct.beginShadows();const $=f.state.shadowsArray;bt.render($,E,k),et===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=g.opaque,O=g.transmissive;if(f.setupLights(),k.isArrayCamera){const ht=k.cameras;if(O.length>0)for(let xt=0,At=ht.length;xt<At;xt++){const Rt=ht[xt];ka(q,O,E,Rt)}Wt&&Ut.render(E);for(let xt=0,At=ht.length;xt<At;xt++){const Rt=ht[xt];Ua(g,E,Rt,Rt.viewport)}}else O.length>0&&ka(q,O,E,k),Wt&&Ut.render(E),Ua(g,E,k);A!==null&&(D.updateMultisampleRenderTarget(A),D.updateRenderTargetMipmap(A)),E.isScene===!0&&E.onAfterRender(x,E,k),se.resetDefaultState(),b=-1,S=null,M.pop(),M.length>0?(f=M[M.length-1],et===!0&&ct.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function $n(E,k,$,q){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||B.intersectsSprite(E)){q&&Et.setFromMatrixPosition(E.matrixWorld).applyMatrix4(gt);const xt=Q.update(E),At=E.material;At.visible&&g.push(E,xt,At,$,Et.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||B.intersectsObject(E))){const xt=Q.update(E),At=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Et.copy(E.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Et.copy(xt.boundingSphere.center)),Et.applyMatrix4(E.matrixWorld).applyMatrix4(gt)),Array.isArray(At)){const Rt=xt.groups;for(let Ht=0,qt=Rt.length;Ht<qt;Ht++){const Lt=Rt[Ht],re=At[Lt.materialIndex];re&&re.visible&&g.push(E,xt,re,$,Et.z,Lt)}}else At.visible&&g.push(E,xt,At,$,Et.z,null)}}const ht=E.children;for(let xt=0,At=ht.length;xt<At;xt++)$n(ht[xt],k,$,q)}function Ua(E,k,$,q){const O=E.opaque,ht=E.transmissive,xt=E.transparent;f.setupLightsView($),et===!0&&ct.setGlobalState(x.clippingPlanes,$),q&&Nt.viewport(P.copy(q)),O.length>0&&Ei(O,k,$),ht.length>0&&Ei(ht,k,$),xt.length>0&&Ei(xt,k,$),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function ka(E,k,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[q.id]===void 0&&(f.state.transmissionRenderTarget[q.id]=new Je(1,1,{generateMipmaps:!0,type:Kt.has("EXT_color_buffer_half_float")||Kt.has("EXT_color_buffer_float")?nn:Gn,minFilter:gi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));const ht=f.state.transmissionRenderTarget[q.id],xt=q.viewport||P;ht.setSize(xt.z,xt.w);const At=x.getRenderTarget();x.setRenderTarget(ht),x.getClearColor(F),X=x.getClearAlpha(),X<1&&x.setClearColor(16777215,.5),x.clear(),Wt&&Ut.render($);const Rt=x.toneMapping;x.toneMapping=ni;const Ht=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),f.setupLightsView(q),et===!0&&ct.setGlobalState(x.clippingPlanes,q),Ei(E,$,q),D.updateMultisampleRenderTarget(ht),D.updateRenderTargetMipmap(ht),Kt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Lt=0,re=k.length;Lt<re;Lt++){const Qt=k[Lt],ye=Qt.object,Oe=Qt.geometry,oe=Qt.material,Pt=Qt.group;if(oe.side===le&&ye.layers.test(q.layers)){const $e=oe.side;oe.side=Ze,oe.needsUpdate=!0,oa(ye,$,q,Oe,oe,Pt),oe.side=$e,oe.needsUpdate=!0,qt=!0}}qt===!0&&(D.updateMultisampleRenderTarget(ht),D.updateRenderTargetMipmap(ht))}x.setRenderTarget(At),x.setClearColor(F,X),Ht!==void 0&&(q.viewport=Ht),x.toneMapping=Rt}function Ei(E,k,$){const q=k.isScene===!0?k.overrideMaterial:null;for(let O=0,ht=E.length;O<ht;O++){const xt=E[O],At=xt.object,Rt=xt.geometry,Ht=q===null?xt.material:q,qt=xt.group;At.layers.test($.layers)&&oa(At,k,$,Rt,Ht,qt)}}function oa(E,k,$,q,O,ht){E.onBeforeRender(x,k,$,q,O,ht),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(x,k,$,q,E,ht),O.transparent===!0&&O.side===le&&O.forceSinglePass===!1?(O.side=Ze,O.needsUpdate=!0,x.renderBufferDirect($,k,q,O,E,ht),O.side=ii,O.needsUpdate=!0,x.renderBufferDirect($,k,q,O,E,ht),O.side=le):x.renderBufferDirect($,k,q,O,E,ht),E.onAfterRender(x,k,$,q,O,ht)}function Xn(E,k,$){k.isScene!==!0&&(k=kt);const q=Ft.get(E),O=f.state.lights,ht=f.state.shadowsArray,xt=O.state.version,At=Ct.getParameters(E,O.state,ht,k,$),Rt=Ct.getProgramCacheKey(At);let Ht=q.programs;q.environment=E.isMeshStandardMaterial?k.environment:null,q.fog=k.fog,q.envMap=(E.isMeshStandardMaterial?H:w).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Ht===void 0&&(E.addEventListener("dispose",Xt),Ht=new Map,q.programs=Ht);let qt=Ht.get(Rt);if(qt!==void 0){if(q.currentProgram===qt&&q.lightsStateVersion===xt)return Oa(E,At),qt}else At.uniforms=Ct.getUniforms(E),E.onBeforeCompile(At,x),qt=Ct.acquireProgram(At,Rt),Ht.set(Rt,qt),q.uniforms=At.uniforms;const Lt=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Lt.clippingPlanes=ct.uniform),Oa(E,At),q.needsLights=Ti(E),q.lightsStateVersion=xt,q.needsLights&&(Lt.ambientLightColor.value=O.state.ambient,Lt.lightProbe.value=O.state.probe,Lt.directionalLights.value=O.state.directional,Lt.directionalLightShadows.value=O.state.directionalShadow,Lt.spotLights.value=O.state.spot,Lt.spotLightShadows.value=O.state.spotShadow,Lt.rectAreaLights.value=O.state.rectArea,Lt.ltc_1.value=O.state.rectAreaLTC1,Lt.ltc_2.value=O.state.rectAreaLTC2,Lt.pointLights.value=O.state.point,Lt.pointLightShadows.value=O.state.pointShadow,Lt.hemisphereLights.value=O.state.hemi,Lt.directionalShadowMap.value=O.state.directionalShadowMap,Lt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Lt.spotShadowMap.value=O.state.spotShadowMap,Lt.spotLightMatrix.value=O.state.spotLightMatrix,Lt.spotLightMap.value=O.state.spotLightMap,Lt.pointShadowMap.value=O.state.pointShadowMap,Lt.pointShadowMatrix.value=O.state.pointShadowMatrix),q.currentProgram=qt,q.uniformsList=null,qt}function Ae(E){if(E.uniformsList===null){const k=E.currentProgram.getUniforms();E.uniformsList=Cs.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function Oa(E,k){const $=Ft.get(E);$.outputColorSpace=k.outputColorSpace,$.batching=k.batching,$.batchingColor=k.batchingColor,$.instancing=k.instancing,$.instancingColor=k.instancingColor,$.instancingMorph=k.instancingMorph,$.skinning=k.skinning,$.morphTargets=k.morphTargets,$.morphNormals=k.morphNormals,$.morphColors=k.morphColors,$.morphTargetsCount=k.morphTargetsCount,$.numClippingPlanes=k.numClippingPlanes,$.numIntersection=k.numClipIntersection,$.vertexAlphas=k.vertexAlphas,$.vertexTangents=k.vertexTangents,$.toneMapping=k.toneMapping}function la(E,k,$,q,O){k.isScene!==!0&&(k=kt),D.resetTextureUnits();const ht=k.fog,xt=q.isMeshStandardMaterial?k.environment:null,At=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ia,Rt=(q.isMeshStandardMaterial?H:w).get(q.envMap||xt),Ht=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,qt=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Lt=!!$.morphAttributes.position,re=!!$.morphAttributes.normal,Qt=!!$.morphAttributes.color;let ye=ni;q.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ye=x.toneMapping);const Oe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,oe=Oe!==void 0?Oe.length:0,Pt=Ft.get(q),$e=f.state.lights;if(et===!0&&(dt===!0||E!==S)){const xe=E===S&&q.id===b;ct.setState(q,E,xe)}let ue=!1;q.version===Pt.__version?(Pt.needsLights&&Pt.lightsStateVersion!==$e.state.version||Pt.outputColorSpace!==At||O.isBatchedMesh&&Pt.batching===!1||!O.isBatchedMesh&&Pt.batching===!0||O.isBatchedMesh&&Pt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Pt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Pt.instancing===!1||!O.isInstancedMesh&&Pt.instancing===!0||O.isSkinnedMesh&&Pt.skinning===!1||!O.isSkinnedMesh&&Pt.skinning===!0||O.isInstancedMesh&&Pt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Pt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Pt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Pt.instancingMorph===!1&&O.morphTexture!==null||Pt.envMap!==Rt||q.fog===!0&&Pt.fog!==ht||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==ct.numPlanes||Pt.numIntersection!==ct.numIntersection)||Pt.vertexAlphas!==Ht||Pt.vertexTangents!==qt||Pt.morphTargets!==Lt||Pt.morphNormals!==re||Pt.morphColors!==Qt||Pt.toneMapping!==ye||Pt.morphTargetsCount!==oe)&&(ue=!0):(ue=!0,Pt.__version=q.version);let sn=Pt.currentProgram;ue===!0&&(sn=Xn(q,k,O));let si=!1,Be=!1,ri=!1;const J=sn.getUniforms(),Dt=Pt.uniforms;if(Nt.useProgram(sn.program)&&(si=!0,Be=!0,ri=!0),q.id!==b&&(b=q.id,Be=!0),si||S!==E){Nt.buffers.depth.getReversed()?(tt.copy(E.projectionMatrix),dh(tt),hh(tt),J.setValue(U,"projectionMatrix",tt)):J.setValue(U,"projectionMatrix",E.projectionMatrix),J.setValue(U,"viewMatrix",E.matrixWorldInverse);const Le=J.map.cameraPosition;Le!==void 0&&Le.setValue(U,Mt.setFromMatrixPosition(E.matrixWorld)),Zt.logarithmicDepthBuffer&&J.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&J.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),S!==E&&(S=E,Be=!0,ri=!0)}if(O.isSkinnedMesh){J.setOptional(U,O,"bindMatrix"),J.setOptional(U,O,"bindMatrixInverse");const xe=O.skeleton;xe&&(xe.boneTexture===null&&xe.computeBoneTexture(),J.setValue(U,"boneTexture",xe.boneTexture,D))}O.isBatchedMesh&&(J.setOptional(U,O,"batchingTexture"),J.setValue(U,"batchingTexture",O._matricesTexture,D),J.setOptional(U,O,"batchingIdTexture"),J.setValue(U,"batchingIdTexture",O._indirectTexture,D),J.setOptional(U,O,"batchingColorTexture"),O._colorsTexture!==null&&J.setValue(U,"batchingColorTexture",O._colorsTexture,D));const ee=$.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Bt.update(O,$,sn),(Be||Pt.receiveShadow!==O.receiveShadow)&&(Pt.receiveShadow=O.receiveShadow,J.setValue(U,"receiveShadow",O.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Dt.envMap.value=Rt,Dt.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&k.environment!==null&&(Dt.envMapIntensity.value=k.environmentIntensity),Be&&(J.setValue(U,"toneMappingExposure",x.toneMappingExposure),Pt.needsLights&&Ba(Dt,ri),ht&&q.fog===!0&&ft.refreshFogUniforms(Dt,ht),ft.refreshMaterialUniforms(Dt,q,G,K,f.state.transmissionRenderTarget[E.id]),Cs.upload(U,Ae(Pt),Dt,D)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Cs.upload(U,Ae(Pt),Dt,D),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&J.setValue(U,"center",O.center),J.setValue(U,"modelViewMatrix",O.modelViewMatrix),J.setValue(U,"normalMatrix",O.normalMatrix),J.setValue(U,"modelMatrix",O.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const xe=q.uniformsGroups;for(let Le=0,tn=xe.length;Le<tn;Le++){const za=xe[Le];N.update(za,sn),N.bind(za,sn)}}return sn}function Ba(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function Ti(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(E,k,$){Ft.get(E.texture).__webglTexture=k,Ft.get(E.depthTexture).__webglTexture=$;const q=Ft.get(E);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=$===void 0,q.__autoAllocateDepthBuffer||Kt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,k){const $=Ft.get(E);$.__webglFramebuffer=k,$.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,$=0){A=E,y=k,T=$;let q=!0,O=null,ht=!1,xt=!1;if(E){const Rt=Ft.get(E);if(Rt.__useDefaultFramebuffer!==void 0)Nt.bindFramebuffer(U.FRAMEBUFFER,null),q=!1;else if(Rt.__webglFramebuffer===void 0)D.setupRenderTarget(E);else if(Rt.__hasExternalTextures)D.rebindTextures(E,Ft.get(E.texture).__webglTexture,Ft.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Lt=E.depthTexture;if(Rt.__boundDepthTexture!==Lt){if(Lt!==null&&Ft.has(Lt)&&(E.width!==Lt.image.width||E.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(E)}}const Ht=E.texture;(Ht.isData3DTexture||Ht.isDataArrayTexture||Ht.isCompressedArrayTexture)&&(xt=!0);const qt=Ft.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(qt[k])?O=qt[k][$]:O=qt[k],ht=!0):E.samples>0&&D.useMultisampledRTT(E)===!1?O=Ft.get(E).__webglMultisampledFramebuffer:Array.isArray(qt)?O=qt[$]:O=qt,P.copy(E.viewport),L.copy(E.scissor),I=E.scissorTest}else P.copy(V).multiplyScalar(G).floor(),L.copy(rt).multiplyScalar(G).floor(),I=ut;if(Nt.bindFramebuffer(U.FRAMEBUFFER,O)&&q&&Nt.drawBuffers(E,O),Nt.viewport(P),Nt.scissor(L),Nt.setScissorTest(I),ht){const Rt=Ft.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+k,Rt.__webglTexture,$)}else if(xt){const Rt=Ft.get(E.texture),Ht=k||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Rt.__webglTexture,$||0,Ht)}b=-1},this.readRenderTargetPixels=function(E,k,$,q,O,ht,xt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Ft.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xt!==void 0&&(At=At[xt]),At){Nt.bindFramebuffer(U.FRAMEBUFFER,At);try{const Rt=E.texture,Ht=Rt.format,qt=Rt.type;if(!Zt.textureFormatReadable(Ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Zt.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-q&&$>=0&&$<=E.height-O&&U.readPixels(k,$,q,O,Ot.convert(Ht),Ot.convert(qt),ht)}finally{const Rt=A!==null?Ft.get(A).__webglFramebuffer:null;Nt.bindFramebuffer(U.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(E,k,$,q,O,ht,xt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Ft.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xt!==void 0&&(At=At[xt]),At){const Rt=E.texture,Ht=Rt.format,qt=Rt.type;if(!Zt.textureFormatReadable(Ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Zt.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=E.width-q&&$>=0&&$<=E.height-O){Nt.bindFramebuffer(U.FRAMEBUFFER,At);const Lt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Lt),U.bufferData(U.PIXEL_PACK_BUFFER,ht.byteLength,U.STREAM_READ),U.readPixels(k,$,q,O,Ot.convert(Ht),Ot.convert(qt),0);const re=A!==null?Ft.get(A).__webglFramebuffer:null;Nt.bindFramebuffer(U.FRAMEBUFFER,re);const Qt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await ch(U,Qt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Lt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ht),U.deleteBuffer(Lt),U.deleteSync(Qt),ht}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,k=null,$=0){E.isTexture!==!0&&(Ma("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,E=arguments[1]);const q=Math.pow(2,-$),O=Math.floor(E.image.width*q),ht=Math.floor(E.image.height*q),xt=k!==null?k.x:0,At=k!==null?k.y:0;D.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,$,0,0,xt,At,O,ht),Nt.unbindTexture()},this.copyTextureToTexture=function(E,k,$=null,q=null,O=0){E.isTexture!==!0&&(Ma("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,E=arguments[1],k=arguments[2],O=arguments[3]||0,$=null);let ht,xt,At,Rt,Ht,qt,Lt,re,Qt;const ye=E.isCompressedTexture?E.mipmaps[O]:E.image;$!==null?(ht=$.max.x-$.min.x,xt=$.max.y-$.min.y,At=$.isBox3?$.max.z-$.min.z:1,Rt=$.min.x,Ht=$.min.y,qt=$.isBox3?$.min.z:0):(ht=ye.width,xt=ye.height,At=ye.depth||1,Rt=0,Ht=0,qt=0),q!==null?(Lt=q.x,re=q.y,Qt=q.z):(Lt=0,re=0,Qt=0);const Oe=Ot.convert(k.format),oe=Ot.convert(k.type);let Pt;k.isData3DTexture?(D.setTexture3D(k,0),Pt=U.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(D.setTexture2DArray(k,0),Pt=U.TEXTURE_2D_ARRAY):(D.setTexture2D(k,0),Pt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,k.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,k.unpackAlignment);const $e=U.getParameter(U.UNPACK_ROW_LENGTH),ue=U.getParameter(U.UNPACK_IMAGE_HEIGHT),sn=U.getParameter(U.UNPACK_SKIP_PIXELS),si=U.getParameter(U.UNPACK_SKIP_ROWS),Be=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ye.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ye.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Rt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ht),U.pixelStorei(U.UNPACK_SKIP_IMAGES,qt);const ri=E.isDataArrayTexture||E.isData3DTexture,J=k.isDataArrayTexture||k.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const Dt=Ft.get(E),ee=Ft.get(k),xe=Ft.get(Dt.__renderTarget),Le=Ft.get(ee.__renderTarget);Nt.bindFramebuffer(U.READ_FRAMEBUFFER,xe.__webglFramebuffer),Nt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let tn=0;tn<At;tn++)ri&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ft.get(E).__webglTexture,O,qt+tn),E.isDepthTexture?(J&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ft.get(k).__webglTexture,O,Qt+tn),U.blitFramebuffer(Rt,Ht,ht,xt,Lt,re,ht,xt,U.DEPTH_BUFFER_BIT,U.NEAREST)):J?U.copyTexSubImage3D(Pt,O,Lt,re,Qt+tn,Rt,Ht,ht,xt):U.copyTexSubImage2D(Pt,O,Lt,re,Qt+tn,Rt,Ht,ht,xt);Nt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else J?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(Pt,O,Lt,re,Qt,ht,xt,At,Oe,oe,ye.data):k.isCompressedArrayTexture?U.compressedTexSubImage3D(Pt,O,Lt,re,Qt,ht,xt,At,Oe,ye.data):U.texSubImage3D(Pt,O,Lt,re,Qt,ht,xt,At,Oe,oe,ye):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,O,Lt,re,ht,xt,Oe,oe,ye.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,O,Lt,re,ye.width,ye.height,Oe,ye.data):U.texSubImage2D(U.TEXTURE_2D,O,Lt,re,ht,xt,Oe,oe,ye);U.pixelStorei(U.UNPACK_ROW_LENGTH,$e),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ue),U.pixelStorei(U.UNPACK_SKIP_PIXELS,sn),U.pixelStorei(U.UNPACK_SKIP_ROWS,si),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Be),O===0&&k.generateMipmaps&&U.generateMipmap(Pt),Nt.unbindTexture()},this.copyTextureToTexture3D=function(E,k,$=null,q=null,O=0){return E.isTexture!==!0&&(Ma("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,q=arguments[1]||null,E=arguments[2],k=arguments[3],O=arguments[4]||0),Ma('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,k,$,q,O)},this.initRenderTarget=function(E){Ft.get(E).__webglFramebuffer===void 0&&D.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?D.setTextureCube(E,0):E.isData3DTexture?D.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?D.setTexture2DArray(E,0):D.setTexture2D(E,0),Nt.unbindTexture()},this.resetState=function(){y=0,T=0,A=null,Nt.reset(),se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}class Ho{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=i}clone(){return new Ho(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class y0 extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class S0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Mo,this.updateRanges=[],this.version=0,this.uuid=Bn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let a=0,s=this.stride;a<s;a++)this.array[t+a]=e.array[i+a];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Xe=new R;class Fs{constructor(t,e,i,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=_n(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=_n(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=_n(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=_n(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=_n(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),a=Me(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=a,this}setXYZW(t,e,i,a,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),a=Me(a,this.array),s=Me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=a,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const a=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[a+s])}return new ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Fs(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const a=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[a+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class nd extends Hn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new It(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Vi;const pa=new R,Gi=new R,Hi=new R,Wi=new W,fa=new W,id=new ae,ls=new R,ma=new R,cs=new R,Xl=new W,Sr=new W,ql=new W;class w0 extends Se{constructor(t=new nd){if(super(),this.isSprite=!0,this.type="Sprite",Vi===void 0){Vi=new be;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new S0(e,5);Vi.setIndex([0,1,2,0,2,3]),Vi.setAttribute("position",new Fs(i,3,0,!1)),Vi.setAttribute("uv",new Fs(i,2,3,!1))}this.geometry=Vi,this.material=t,this.center=new W(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gi.setFromMatrixScale(this.matrixWorld),id.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Hi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gi.multiplyScalar(-Hi.z);const i=this.material.rotation;let a,s;i!==0&&(s=Math.cos(i),a=Math.sin(i));const r=this.center;ds(ls.set(-.5,-.5,0),Hi,r,Gi,a,s),ds(ma.set(.5,-.5,0),Hi,r,Gi,a,s),ds(cs.set(.5,.5,0),Hi,r,Gi,a,s),Xl.set(0,0),Sr.set(1,0),ql.set(1,1);let o=t.ray.intersectTriangle(ls,ma,cs,!1,pa);if(o===null&&(ds(ma.set(-.5,.5,0),Hi,r,Gi,a,s),Sr.set(0,1),o=t.ray.intersectTriangle(ls,cs,ma,!1,pa),o===null))return;const l=t.ray.origin.distanceTo(pa);l<t.near||l>t.far||e.push({distance:l,point:pa.clone(),uv:dn.getInterpolation(pa,ls,ma,cs,Xl,Sr,ql,new W),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ds(n,t,e,i,a,s){Wi.subVectors(n,e).addScalar(.5).multiply(i),a!==void 0?(fa.x=s*Wi.x-a*Wi.y,fa.y=a*Wi.x+s*Wi.y):fa.copy(Wi),n.copy(t),n.x+=fa.x,n.y+=fa.y,n.applyMatrix4(id)}class ad extends He{constructor(t=null,e=1,i=1,a,s,r,o,l,c=je,d=je,h,p){super(null,r,o,l,c,d,a,s,h,p),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Yl extends ke{constructor(t,e,i,a=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=a}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const $i=new ae,Kl=new ae,hs=[],Zl=new ai,b0=new ae,ga=new j,va=new wi;class ti extends j{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Yl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let a=0;a<i;a++)this.setMatrixAt(a,b0)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,$i),Zl.copy(t.boundingBox).applyMatrix4($i),this.boundingBox.union(Zl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,$i),va.copy(t.boundingSphere).applyMatrix4($i),this.boundingSphere.union(va)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,a=this.morphTexture.source.data.data,s=i.length+1,r=t*s+1;for(let o=0;o<i.length;o++)i[o]=a[r+o]}raycast(t,e){const i=this.matrixWorld,a=this.count;if(ga.geometry=this.geometry,ga.material=this.material,ga.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),va.copy(this.boundingSphere),va.applyMatrix4(i),t.ray.intersectsSphere(va)!==!1))for(let s=0;s<a;s++){this.getMatrixAt(s,$i),Kl.multiplyMatrices(i,$i),ga.matrixWorld=Kl,ga.raycast(t,hs);for(let r=0,o=hs.length;r<o;r++){const l=hs[r];l.instanceId=s,l.object=this,e.push(l)}hs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Yl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,a=i.length+1;this.morphTexture===null&&(this.morphTexture=new ad(new Float32Array(a*this.count),a,this.count,Gs,Mn));const s=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=a*t;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class sd extends Hn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new It(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ns=new R,Us=new R,jl=new ae,xa=new Ws,us=new wi,wr=new R,Jl=new R;class E0 extends Se{constructor(t=new be,e=new sd){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let a=1,s=e.count;a<s;a++)Ns.fromBufferAttribute(e,a-1),Us.fromBufferAttribute(e,a),i[a]=i[a-1],i[a]+=Ns.distanceTo(Us);t.setAttribute("lineDistance",new Jt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,a=this.matrixWorld,s=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),us.copy(i.boundingSphere),us.applyMatrix4(a),us.radius+=s,t.ray.intersectsSphere(us)===!1)return;jl.copy(a).invert(),xa.copy(t.ray).applyMatrix4(jl);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=i.index,p=i.attributes.position;if(d!==null){const u=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let v=u,g=m-1;v<g;v+=c){const f=d.getX(v),_=d.getX(v+1),M=ps(this,t,xa,l,f,_);M&&e.push(M)}if(this.isLineLoop){const v=d.getX(m-1),g=d.getX(u),f=ps(this,t,xa,l,v,g);f&&e.push(f)}}else{const u=Math.max(0,r.start),m=Math.min(p.count,r.start+r.count);for(let v=u,g=m-1;v<g;v+=c){const f=ps(this,t,xa,l,v,v+1);f&&e.push(f)}if(this.isLineLoop){const v=ps(this,t,xa,l,m-1,u);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const a=e[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function ps(n,t,e,i,a,s){const r=n.geometry.attributes.position;if(Ns.fromBufferAttribute(r,a),Us.fromBufferAttribute(r,s),e.distanceSqToSegment(Ns,Us,wr,Jl)>i)return;wr.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(wr);if(!(l<t.near||l>t.far))return{distance:l,point:Jl.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const Ql=new R,tc=new R;class T0 extends E0{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let a=0,s=e.count;a<s;a+=2)Ql.fromBufferAttribute(e,a),tc.fromBufferAttribute(e,a+1),i[a]=a===0?0:i[a-1],i[a+1]=i[a]+Ql.distanceTo(tc);t.setAttribute("lineDistance",new Jt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class C0 extends Hn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new It(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ec=new ae,wo=new Ws,fs=new wi,ms=new R;class P0 extends Se{constructor(t=new be,e=new C0){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,a=this.matrixWorld,s=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),fs.copy(i.boundingSphere),fs.applyMatrix4(a),fs.radius+=s,t.ray.intersectsSphere(fs)===!1)return;ec.copy(a).invert(),wo.copy(t.ray).applyMatrix4(ec);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,h=i.attributes.position;if(c!==null){const p=Math.max(0,r.start),u=Math.min(c.count,r.start+r.count);for(let m=p,v=u;m<v;m++){const g=c.getX(m);ms.fromBufferAttribute(h,g),nc(ms,g,l,a,t,e,this)}}else{const p=Math.max(0,r.start),u=Math.min(h.count,r.start+r.count);for(let m=p,v=u;m<v;m++)ms.fromBufferAttribute(h,m),nc(ms,m,l,a,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const a=e[i[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=a.length;s<r;s++){const o=a[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function nc(n,t,e,i,a,s,r){const o=wo.distanceSqToPoint(n);if(o<e){const l=new R;wo.closestPointToPoint(n,l),l.applyMatrix4(i);const c=a.ray.origin.distanceTo(l);if(c<a.near||c>a.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class ra extends He{constructor(t,e,i,a,s,r,o,l,c){super(t,e,i,a,s,r,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,a=this.getPoint(0),s=0;e.push(0);for(let r=1;r<=t;r++)i=this.getPoint(r/t),s+=i.distanceTo(a),e.push(s),a=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let a=0;const s=i.length;let r;e?r=e:r=t*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(a=Math.floor(o+(l-o)/2),c=i[a]-r,c<0)o=a+1;else if(c>0)l=a-1;else{l=a;break}if(a=l,i[a]===r)return a/(s-1);const d=i[a],p=i[a+1]-d,u=(r-d)/p;return(a+u)/(s-1)}getTangent(t,e){let a=t-1e-4,s=t+1e-4;a<0&&(a=0),s>1&&(s=1);const r=this.getPoint(a),o=this.getPoint(s),l=e||(r.isVector2?new W:new R);return l.copy(o).sub(r).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new R,a=[],s=[],r=[],o=new R,l=new ae;for(let u=0;u<=t;u++){const m=u/t;a[u]=this.getTangentAt(m,new R)}s[0]=new R,r[0]=new R;let c=Number.MAX_VALUE;const d=Math.abs(a[0].x),h=Math.abs(a[0].y),p=Math.abs(a[0].z);d<=c&&(c=d,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),p<=c&&i.set(0,0,1),o.crossVectors(a[0],i).normalize(),s[0].crossVectors(a[0],o),r[0].crossVectors(a[0],s[0]);for(let u=1;u<=t;u++){if(s[u]=s[u-1].clone(),r[u]=r[u-1].clone(),o.crossVectors(a[u-1],a[u]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Pe(a[u-1].dot(a[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(o,m))}r[u].crossVectors(a[u],s[u])}if(e===!0){let u=Math.acos(Pe(s[0].dot(s[t]),-1,1));u/=t,a[0].dot(o.crossVectors(s[0],s[t]))>0&&(u=-u);for(let m=1;m<=t;m++)s[m].applyMatrix4(l.makeRotationAxis(a[m],u*m)),r[m].crossVectors(a[m],s[m])}return{tangents:a,normals:s,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class rd extends Wn{constructor(t=0,e=0,i=1,a=1,s=0,r=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=a,this.aStartAngle=s,this.aEndAngle=r,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new W){const i=e,a=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const r=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=a;for(;s>a;)s-=a;s<Number.EPSILON&&(r?s=0:s=a),this.aClockwise===!0&&!r&&(s===a?s=-a:s=s-a);const o=this.aStartAngle+t*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=l-this.aX,u=c-this.aY;l=p*d-u*h+this.aX,c=p*h+u*d+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class A0 extends rd{constructor(t,e,i,a,s,r){super(t,e,i,i,a,s,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Wo(){let n=0,t=0,e=0,i=0;function a(s,r,o,l){n=s,t=o,e=-3*s+3*r-2*o-l,i=2*s-2*r+o+l}return{initCatmullRom:function(s,r,o,l,c){a(r,o,c*(o-s),c*(l-r))},initNonuniformCatmullRom:function(s,r,o,l,c,d,h){let p=(r-s)/c-(o-s)/(c+d)+(o-r)/d,u=(o-r)/d-(l-r)/(d+h)+(l-o)/h;p*=d,u*=d,a(r,o,p,u)},calc:function(s){const r=s*s,o=r*s;return n+t*s+e*r+i*o}}}const gs=new R,br=new Wo,Er=new Wo,Tr=new Wo;class bo extends Wn{constructor(t=[],e=!1,i="centripetal",a=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=a}getPoint(t,e=new R){const i=e,a=this.points,s=a.length,r=(s-(this.closed?0:1))*t;let o=Math.floor(r),l=r-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,d;this.closed||o>0?c=a[(o-1)%s]:(gs.subVectors(a[0],a[1]).add(a[0]),c=gs);const h=a[o%s],p=a[(o+1)%s];if(this.closed||o+2<s?d=a[(o+2)%s]:(gs.subVectors(a[s-1],a[s-2]).add(a[s-1]),d=gs),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(h),u),v=Math.pow(h.distanceToSquared(p),u),g=Math.pow(p.distanceToSquared(d),u);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),br.initNonuniformCatmullRom(c.x,h.x,p.x,d.x,m,v,g),Er.initNonuniformCatmullRom(c.y,h.y,p.y,d.y,m,v,g),Tr.initNonuniformCatmullRom(c.z,h.z,p.z,d.z,m,v,g)}else this.curveType==="catmullrom"&&(br.initCatmullRom(c.x,h.x,p.x,d.x,this.tension),Er.initCatmullRom(c.y,h.y,p.y,d.y,this.tension),Tr.initCatmullRom(c.z,h.z,p.z,d.z,this.tension));return i.set(br.calc(l),Er.calc(l),Tr.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const a=t.points[e];this.points.push(a.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const a=this.points[e];t.points.push(a.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const a=t.points[e];this.points.push(new R().fromArray(a))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ic(n,t,e,i,a){const s=(i-t)*.5,r=(a-e)*.5,o=n*n,l=n*o;return(2*e-2*i+s+r)*l+(-3*e+3*i-2*s-r)*o+s*n+e}function R0(n,t){const e=1-n;return e*e*t}function D0(n,t){return 2*(1-n)*n*t}function L0(n,t){return n*n*t}function ba(n,t,e,i){return R0(n,t)+D0(n,e)+L0(n,i)}function I0(n,t){const e=1-n;return e*e*e*t}function F0(n,t){const e=1-n;return 3*e*e*n*t}function N0(n,t){return 3*(1-n)*n*n*t}function U0(n,t){return n*n*n*t}function Ea(n,t,e,i,a){return I0(n,t)+F0(n,e)+N0(n,i)+U0(n,a)}class k0 extends Wn{constructor(t=new W,e=new W,i=new W,a=new W){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=a}getPoint(t,e=new W){const i=e,a=this.v0,s=this.v1,r=this.v2,o=this.v3;return i.set(Ea(t,a.x,s.x,r.x,o.x),Ea(t,a.y,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class O0 extends Wn{constructor(t=new R,e=new R,i=new R,a=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=a}getPoint(t,e=new R){const i=e,a=this.v0,s=this.v1,r=this.v2,o=this.v3;return i.set(Ea(t,a.x,s.x,r.x,o.x),Ea(t,a.y,s.y,r.y,o.y),Ea(t,a.z,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class B0 extends Wn{constructor(t=new W,e=new W){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new W){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class z0 extends Wn{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class V0 extends Wn{constructor(t=new W,e=new W,i=new W){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new W){const i=e,a=this.v0,s=this.v1,r=this.v2;return i.set(ba(t,a.x,s.x,r.x),ba(t,a.y,s.y,r.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class od extends Wn{constructor(t=new R,e=new R,i=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new R){const i=e,a=this.v0,s=this.v1,r=this.v2;return i.set(ba(t,a.x,s.x,r.x),ba(t,a.y,s.y,r.y),ba(t,a.z,s.z,r.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class G0 extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new W){const i=e,a=this.points,s=(a.length-1)*t,r=Math.floor(s),o=s-r,l=a[r===0?r:r-1],c=a[r],d=a[r>a.length-2?a.length-1:r+1],h=a[r>a.length-3?a.length-1:r+2];return i.set(ic(o,l.x,c.x,d.x,h.x),ic(o,l.y,c.y,d.y,h.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const a=t.points[e];this.points.push(a.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const a=this.points[e];t.points.push(a.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const a=t.points[e];this.points.push(new W().fromArray(a))}return this}}var H0=Object.freeze({__proto__:null,ArcCurve:A0,CatmullRomCurve3:bo,CubicBezierCurve:k0,CubicBezierCurve3:O0,EllipseCurve:rd,LineCurve:B0,LineCurve3:z0,QuadraticBezierCurve:V0,QuadraticBezierCurve3:od,SplineCurve:G0});class Ke extends be{constructor(t=[new W(0,-.5),new W(.5,0),new W(0,.5)],e=12,i=0,a=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:a},e=Math.floor(e),a=Pe(a,0,Math.PI*2);const s=[],r=[],o=[],l=[],c=[],d=1/e,h=new R,p=new W,u=new R,m=new R,v=new R;let g=0,f=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,f=t[_+1].y-t[_].y,u.x=f*1,u.y=-g,u.z=f*0,v.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:g=t[_+1].x-t[_].x,f=t[_+1].y-t[_].y,u.x=f*1,u.y=-g,u.z=f*0,m.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),l.push(u.x,u.y,u.z),v.copy(m)}for(let _=0;_<=e;_++){const M=i+_*d*a,x=Math.sin(M),C=Math.cos(M);for(let y=0;y<=t.length-1;y++){h.x=t[y].x*x,h.y=t[y].y,h.z=t[y].x*C,r.push(h.x,h.y,h.z),p.x=_/e,p.y=y/(t.length-1),o.push(p.x,p.y);const T=l[3*y+0]*x,A=l[3*y+1],b=l[3*y+0]*C;c.push(T,A,b)}}for(let _=0;_<e;_++)for(let M=0;M<t.length-1;M++){const x=M+_*t.length,C=x,y=x+t.length,T=x+t.length+1,A=x+1;s.push(C,y,A),s.push(T,A,y)}this.setIndex(s),this.setAttribute("position",new Jt(r,3)),this.setAttribute("uv",new Jt(o,2)),this.setAttribute("normal",new Jt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ke(t.points,t.segments,t.phiStart,t.phiLength)}}class $o extends be{constructor(t=1,e=32,i=0,a=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:a},e=Math.max(3,e);const s=[],r=[],o=[],l=[],c=new R,d=new W;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,p=3;h<=e;h++,p+=3){const u=i+h/e*a;c.x=t*Math.cos(u),c.y=t*Math.sin(u),r.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(r[p]/t+1)/2,d.y=(r[p+1]/t+1)/2,l.push(d.x,d.y)}for(let h=1;h<=e;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Jt(r,3)),this.setAttribute("normal",new Jt(o,3)),this.setAttribute("uv",new Jt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $o(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Vt extends be{constructor(t=1,e=1,i=1,a=32,s=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:a,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l};const c=this;a=Math.floor(a),s=Math.floor(s);const d=[],h=[],p=[],u=[];let m=0;const v=[],g=i/2;let f=0;_(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(d),this.setAttribute("position",new Jt(h,3)),this.setAttribute("normal",new Jt(p,3)),this.setAttribute("uv",new Jt(u,2));function _(){const x=new R,C=new R;let y=0;const T=(e-t)/i;for(let A=0;A<=s;A++){const b=[],S=A/s,P=S*(e-t)+t;for(let L=0;L<=a;L++){const I=L/a,F=I*l+o,X=Math.sin(F),z=Math.cos(F);C.x=P*X,C.y=-S*i+g,C.z=P*z,h.push(C.x,C.y,C.z),x.set(X,T,z).normalize(),p.push(x.x,x.y,x.z),u.push(I,1-S),b.push(m++)}v.push(b)}for(let A=0;A<a;A++)for(let b=0;b<s;b++){const S=v[b][A],P=v[b+1][A],L=v[b+1][A+1],I=v[b][A+1];(t>0||b!==0)&&(d.push(S,P,I),y+=3),(e>0||b!==s-1)&&(d.push(P,L,I),y+=3)}c.addGroup(f,y,0),f+=y}function M(x){const C=m,y=new W,T=new R;let A=0;const b=x===!0?t:e,S=x===!0?1:-1;for(let L=1;L<=a;L++)h.push(0,g*S,0),p.push(0,S,0),u.push(.5,.5),m++;const P=m;for(let L=0;L<=a;L++){const F=L/a*l+o,X=Math.cos(F),z=Math.sin(F);T.x=b*z,T.y=g*S,T.z=b*X,h.push(T.x,T.y,T.z),p.push(0,S,0),y.x=X*.5+.5,y.y=z*.5*S+.5,u.push(y.x,y.y),m++}for(let L=0;L<a;L++){const I=C+L,F=P+L;x===!0?d.push(F,F+1,I):d.push(F+1,F,I),A+=3}c.addGroup(f,A,x===!0?1:2),f+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ta extends Vt{constructor(t=1,e=1,i=32,a=1,s=!1,r=0,o=Math.PI*2){super(0,t,e,i,a,s,r,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:a,openEnded:s,thetaStart:r,thetaLength:o}}static fromJSON(t){return new Ta(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ia extends be{constructor(t=.5,e=1,i=32,a=1,s=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:a,thetaStart:s,thetaLength:r},i=Math.max(3,i),a=Math.max(1,a);const o=[],l=[],c=[],d=[];let h=t;const p=(e-t)/a,u=new R,m=new W;for(let v=0;v<=a;v++){for(let g=0;g<=i;g++){const f=s+g/i*r;u.x=h*Math.cos(f),u.y=h*Math.sin(f),l.push(u.x,u.y,u.z),c.push(0,0,1),m.x=(u.x/e+1)/2,m.y=(u.y/e+1)/2,d.push(m.x,m.y)}h+=p}for(let v=0;v<a;v++){const g=v*(i+1);for(let f=0;f<i;f++){const _=f+g,M=_,x=_+i+1,C=_+i+2,y=_+1;o.push(M,x,y),o.push(x,C,y)}}this.setIndex(o),this.setAttribute("position",new Jt(l,3)),this.setAttribute("normal",new Jt(c,3)),this.setAttribute("uv",new Jt(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ia(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class En extends be{constructor(t=1,e=32,i=16,a=0,s=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:a,phiLength:s,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const d=[],h=new R,p=new R,u=[],m=[],v=[],g=[];for(let f=0;f<=i;f++){const _=[],M=f/i;let x=0;f===0&&r===0?x=.5/e:f===i&&l===Math.PI&&(x=-.5/e);for(let C=0;C<=e;C++){const y=C/e;h.x=-t*Math.cos(a+y*s)*Math.sin(r+M*o),h.y=t*Math.cos(r+M*o),h.z=t*Math.sin(a+y*s)*Math.sin(r+M*o),m.push(h.x,h.y,h.z),p.copy(h).normalize(),v.push(p.x,p.y,p.z),g.push(y+x,1-M),_.push(c++)}d.push(_)}for(let f=0;f<i;f++)for(let _=0;_<e;_++){const M=d[f][_+1],x=d[f][_],C=d[f+1][_],y=d[f+1][_+1];(f!==0||r>0)&&u.push(M,x,y),(f!==i-1||l<Math.PI)&&u.push(x,C,y)}this.setIndex(u),this.setAttribute("position",new Jt(m,3)),this.setAttribute("normal",new Jt(v,3)),this.setAttribute("uv",new Jt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new En(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Tn extends be{constructor(t=1,e=.4,i=12,a=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:a,arc:s},i=Math.floor(i),a=Math.floor(a);const r=[],o=[],l=[],c=[],d=new R,h=new R,p=new R;for(let u=0;u<=i;u++)for(let m=0;m<=a;m++){const v=m/a*s,g=u/i*Math.PI*2;h.x=(t+e*Math.cos(g))*Math.cos(v),h.y=(t+e*Math.cos(g))*Math.sin(v),h.z=e*Math.sin(g),o.push(h.x,h.y,h.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),p.subVectors(h,d).normalize(),l.push(p.x,p.y,p.z),c.push(m/a),c.push(u/i)}for(let u=1;u<=i;u++)for(let m=1;m<=a;m++){const v=(a+1)*u+m-1,g=(a+1)*(u-1)+m-1,f=(a+1)*(u-1)+m,_=(a+1)*u+m;r.push(v,g,_),r.push(g,f,_)}this.setIndex(r),this.setAttribute("position",new Jt(o,3)),this.setAttribute("normal",new Jt(l,3)),this.setAttribute("uv",new Jt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ks extends be{constructor(t=new od(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,i=1,a=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:a,closed:s};const r=t.computeFrenetFrames(e,s);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const o=new R,l=new R,c=new W;let d=new R;const h=[],p=[],u=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new Jt(h,3)),this.setAttribute("normal",new Jt(p,3)),this.setAttribute("uv",new Jt(u,2));function v(){for(let M=0;M<e;M++)g(M);g(s===!1?e:0),_(),f()}function g(M){d=t.getPointAt(M/e,d);const x=r.normals[M],C=r.binormals[M];for(let y=0;y<=a;y++){const T=y/a*Math.PI*2,A=Math.sin(T),b=-Math.cos(T);l.x=b*x.x+A*C.x,l.y=b*x.y+A*C.y,l.z=b*x.z+A*C.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=d.x+i*l.x,o.y=d.y+i*l.y,o.z=d.z+i*l.z,h.push(o.x,o.y,o.z)}}function f(){for(let M=1;M<=e;M++)for(let x=1;x<=a;x++){const C=(a+1)*(M-1)+(x-1),y=(a+1)*M+(x-1),T=(a+1)*M+x,A=(a+1)*(M-1)+x;m.push(C,y,A),m.push(y,T,A)}}function _(){for(let M=0;M<=e;M++)for(let x=0;x<=a;x++)c.x=M/e,c.y=x/a,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ks(new H0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class W0 extends Ee{static get type(){return"RawShaderMaterial"}constructor(t){super(t),this.isRawShaderMaterial=!0}}class ne extends Hn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new It(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class qe extends ne{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new W(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Pe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new It(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new It(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new It(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Ps extends Hn{static get type(){return"MeshNormalMaterial"}constructor(t){super(),this.isMeshNormalMaterial=!0,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=No,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(t)}copy(t){return super.copy(t),this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.flatShading=t.flatShading,this}}class Xo extends Se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class $0 extends Xo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Cr=new ae,ac=new R,sc=new R;class ld{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Bo,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;ac.setFromMatrixPosition(t.matrixWorld),e.position.copy(ac),sc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(sc),e.updateMatrixWorld(),Cr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cr),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Cr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const rc=new ae,_a=new R,Pr=new R;class X0 extends ld{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new W(4,2),this._viewportCount=6,this._viewports=[new ve(2,1,1,1),new ve(0,1,1,1),new ve(3,1,1,1),new ve(1,1,1,1),new ve(3,0,1,1),new ve(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,a=this.matrix,s=t.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),_a.setFromMatrixPosition(t.matrixWorld),i.position.copy(_a),Pr.copy(i.position),Pr.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Pr),i.updateMatrixWorld(),a.makeTranslation(-_a.x,-_a.y,-_a.z),rc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rc)}}class Ng extends Xo{constructor(t,e,i=0,a=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=a,this.shadow=new X0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class q0 extends ld{constructor(){super(new zo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ar extends Xo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new q0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class cd{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=oc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=oc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function oc(){return performance.now()}const lc=new ae;class Y0{constructor(t,e,i=0,a=1/0){this.ray=new Ws(t,e),this.near=i,this.far=a,this.camera=null,this.layers=new ko,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return lc.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lc),this}intersectObject(t,e=!0,i=[]){return Eo(t,this,i,e),i.sort(cc),i}intersectObjects(t,e=!0,i=[]){for(let a=0,s=t.length;a<s;a++)Eo(t[a],this,i,e);return i.sort(cc),i}}function cc(n,t){return n.distance-t.distance}function Eo(n,t,e,i){let a=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(a=!1),a===!0&&i===!0){const s=n.children;for(let r=0,o=s.length;r<o;r++)Eo(s[r],t,e,!0)}}class K0{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Pe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Z0 extends T0{constructor(t=10,e=10,i=4473924,a=8947848){i=new It(i),a=new It(a);const s=e/2,r=t/e,o=t/2,l=[],c=[];for(let p=0,u=0,m=-o;p<=e;p++,m+=r){l.push(-o,0,m,o,0,m),l.push(m,0,-o,m,0,o);const v=p===s?i:a;v.toArray(c,u),u+=3,v.toArray(c,u),u+=3,v.toArray(c,u),u+=3,v.toArray(c,u),u+=3}const d=new be;d.setAttribute("position",new Jt(l,3)),d.setAttribute("color",new Jt(c,3));const h=new sd({vertexColors:!0,toneMapped:!1});super(d,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:To}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=To);const Rr=[[0,0],[0,-28],[0,28],[-68,-24],[68,-24],[-68,24],[68,24],[0,-56],[0,56]],dc=6,vs=10;function Dr(n,t,e=0){return!(n.right+e<=t.left||n.left>=t.right+e||n.bottom+e<=t.top||n.top>=t.bottom+e)}const un={container:null,elements:[],onLabelClick:null,_projVec:new R,_candidates:[],_obstacles:[],_placed:[],_lastLabelsVisible:!0,_lastLabelFilter:"all",init(n,t){this.container=n,this.onLabelClick=t},setLabels(n){if(this.container){this.container.innerHTML="",this.elements=[];for(const t of n){const e=document.createElement("button");e.type="button",e.className="scene-label",e.dataset.labelId=t.id,e.dataset.componentId=t.componentId||"",e.dataset.system=t.system||"structural";const i=(Aa[t.system]||Aa.structural).hex,a=document.createElement("span");a.className="label-dot",a.style.background=i;const s=ys[t.componentId],r=t.shortTitle||t.title||(s?s.shortLabel:t.id),o=document.createElement("span");o.className="label-text",o.textContent=r;const l=document.createElement("span");l.className="label-metric",l.textContent="",e.append(a,o,l),e.addEventListener("click",h=>{h.stopPropagation(),this.onLabelClick&&this.onLabelClick(t)}),e.style.display="inline-flex",e.style.visibility="hidden",this.container.appendChild(e);const c=Math.max(64,Math.min(168,e.offsetWidth||110)),d=Math.max(20,Math.min(28,e.offsetHeight||22));e.style.display="none",e.style.visibility="visible",this.elements.push({def:t,el:e,nameSpan:o,statSpan:l,lastStatText:"",width:c,height:d,x:0,y:0,visible:!1})}}},_getCompactStat(n,t){if(!t)return"";switch(n){case"reactor-building":return`${t.containmentPressureKPa.toFixed(0)}kPa`;case"reactor":return`${t.primaryHotTempC.toFixed(0)}°C`;case"fuel-assembly":return`${t.neutronFluxPct.toFixed(0)}%`;case"steam-generator":return`${t.steamPressureMPa.toFixed(1)}MPa`;case"pressurizer":return`${t.primaryPressureMPa.toFixed(1)}MPa`;case"rcp":return`${t.rcp1Rpm}rpm`;case"turbine-hall":return`${t.condenserPressureKPa.toFixed(1)}kPa`;case"steam-turbine":return`${t.turbineRpm}rpm`;case"generator":return`${t.electricalPowerMW}MW`;case"msr":return`${t.msrReheatTempC.toFixed(0)}°C`;case"cooling-tower":return`${t.coolingOutletTempC.toFixed(0)}°C`;case"auxiliary":return`${t.boronPpm}ppm`;case"switchyard":return`${t.gridVoltageKV.toFixed(0)}kV`;default:return""}},update(n,t,e,i,a=null){if(!this.container)return;this._lastArgs={camera:n,width:t,height:e,sim:a};const s=i.labelsVisible!==!1,r=!i.mcrWorkspace||i.mcrWorkspace==="3d",o=i.labelFilter||"all",l=i.selectedComponentId||null;if(this._lastLabelsVisible=s,this._lastLabelFilter=o,!s||!r||t<40||e<40){for(const h of this.elements)(h.visible||h.el.style.display!=="none")&&(h.el.style.display="none",h.visible=!1);return}this._obstacles.length=0;const c=this.container.getBoundingClientRect(),d=document.querySelectorAll("[data-hud-obstacle]");for(let h=0;h<d.length;h++){const p=d[h];if(p.classList.contains("hidden"))continue;const u=p.getBoundingClientRect();u.width<=0||u.height<=0||this._obstacles.push({left:u.left-c.left,top:u.top-c.top,right:u.right-c.left,bottom:u.bottom-c.top})}this._candidates.length=0;for(const h of this.elements){const{def:p,el:u}=h;let m=!0;if(o==="selected"?m=p.componentId===l:o!=="all"&&(o==="safety"?m=p.system==="safety"||p.componentId==="reactor-building":m=p.system===o),!m){(h.visible||u.style.display!=="none")&&(u.style.display="none",h.visible=!1);continue}const v=this._getCompactStat(p.componentId,a);if(v!==h.lastStatText)if(h.lastStatText=v,h.statSpan.textContent=v?`· ${v}`:"",h.visible)h.width=Math.max(64,Math.min(168,u.offsetWidth||h.width)),h.height=Math.max(20,Math.min(28,u.offsetHeight||h.height));else{const x=h.nameSpan.textContent.length+h.statSpan.textContent.length;h.width=Math.max(68,Math.min(168,Math.round(x*6.4+26)))}this._projVec.copy(p.pos),p.followObj&&p.followBase&&this._projVec.add(p.followObj.position).sub(p.followBase);const g=this._projVec.project(n);if(g.z>1||g.z<-1||g.x<-1.02||g.x>1.02||g.y<-1.02||g.y>1.02){(h.visible||u.style.display!=="none")&&(u.style.display="none",h.visible=!1);continue}const f=(g.x*.5+.5)*t,_=(-g.y*.5+.5)*e,M=p.componentId===l;this._candidates.push({item:h,sx:f,sy:_,depth:g.z,isSelected:M})}this._candidates.sort((h,p)=>h.isSelected!==p.isSelected?h.isSelected?-1:1:h.depth-p.depth),this._placed.length=0;for(const h of this._candidates){const{item:p,sx:u,sy:m,isSelected:v}=h,g=p.width*.5,f=p.height*.5;let _=null;for(let M=0;M<Rr.length;M++){const x=u+Rr[M][0],C=m+Rr[M][1],y={left:x-g,right:x+g,top:C-f,bottom:C+f};if(y.left<vs||y.right>t-vs||y.top<vs||y.bottom>e-vs)continue;let T=!1;for(let A=0;A<this._obstacles.length;A++)if(Dr(y,this._obstacles[A],dc)){T=!0;break}if(!T){for(let A=0;A<this._placed.length;A++)if(Dr(y,this._placed[A],dc)){T=!0;break}if(!T){_={cx:x,cy:C,box:y};break}}}if(!_){(p.visible||p.el.style.display!=="none")&&(p.el.style.display="none",p.visible=!1);continue}if(this._placed.push(_.box),p.x=_.cx,p.y=_.cy,p.visible=!0,p.el.style.display="inline-flex",p.el.style.transform=`translate3d(${_.cx.toFixed(1)}px, ${_.cy.toFixed(1)}px, 0) translate(-50%, -50%)`,p.el.classList.toggle("selected",v),!p._measured){const M=p.el.offsetWidth,x=p.el.offsetHeight;M>0&&x>0&&(p.width=M,p.height=x,p._measured=!0)}}},setVisible(n){const t=!!n;if(this._lastLabelsVisible=t,t)this._lastArgs&&this.update(this._lastArgs.camera,this._lastArgs.width,this._lastArgs.height,{...wt.state||{},labelsVisible:!0},this._lastArgs.sim);else for(const e of this.elements)(e.visible||e.el.style.display!=="none")&&(e.el.style.display="none",e.visible=!1)},setFilter(n){this._lastLabelFilter=n||"all",this._lastArgs&&this.update(this._lastArgs.camera,this._lastArgs.width,this._lastArgs.height,{...wt.state||{},labelFilter:this._lastLabelFilter},this._lastArgs.sim)},getMetrics(){const n=wt.state?wt.state.labelsVisible!==!1:this._lastLabelsVisible,t=wt.state?wt.state.labelFilter||"all":this._lastLabelFilter,e=[];if(n)for(const a of this.elements)a.visible&&a.el.style.display!=="none"&&e.push({id:a.def.id,componentId:a.def.componentId,text:`${a.nameSpan.textContent}${a.statSpan.textContent?" "+a.statSpan.textContent:""}`,x:Math.round(a.x-a.width*.5),y:Math.round(a.y-a.height*.5),width:Math.round(a.width),height:Math.round(a.height)});let i=0;for(let a=0;a<e.length;a++){const s=e[a],r={left:s.x,top:s.y,right:s.x+s.width,bottom:s.y+s.height};for(let o=a+1;o<e.length;o++){const l=e[o],c={left:l.x,top:l.y,right:l.x+l.width,bottom:l.y+l.height};Dr(r,c,0)&&i++}}return{labelsVisible:n,labelFilter:t,totalLabels:this.elements.length,visibleLabels:e.length,overlapCount:i,items:e}}};function j0(n){let t=n>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function ei(n,t,e=1337){let i=Math.imul(n,374761393)+Math.imul(t,668265263)+Math.imul(e,1442695041);return i=(i^i>>>13)>>>0,i=Math.imul(i,1274126177)>>>0,((i^i>>>16)>>>0)/4294967296}function J0(n,t,e=16,i=16,a=1337){const s=Math.floor(n),r=Math.floor(t),o=n-s,l=t-r,c=o*o*(3-2*o),d=l*l*(3-2*l),h=(s%e+e)%e,p=(r%i+i)%i,u=(h+1)%e,m=(p+1)%i,v=ei(h,p,a),g=ei(u,p,a),f=ei(h,m,a),_=ei(u,m,a);return(v*(1-c)+g*c)*(1-d)+(f*(1-c)+_*c)*d}function Sn(n,t,e,i=4,a=1337){let s=0,r=.5,o=1,l=0;for(let c=0;c<i;c++)s+=r*J0(n*o,t*o,e*o,e*o,a+c*97),l+=r,r*=.5,o*=2;return s/l}function ln(n,t=1,e=1,i=!0,a=4,s=null){const r=new ra(n);return r.wrapS=r.wrapT=ta,r.repeat.set(t,e),r.anisotropy=a,r.colorSpace=i?Ne:bn,r.needsUpdate=!0,s&&s.push(r),r}function Fa(n,t=1.6,e=1,i=1,a=4,s=null){const r=n.width,o=n.height,l=n.getContext("2d").getImageData(0,0,r,o).data,c=document.createElement("canvas");c.width=r,c.height=o;const d=c.getContext("2d"),h=d.createImageData(r,o),p=h.data,u=(m,v)=>{const g=(m%r+r)%r,f=(v%o+o)%o;return l[(f*r+g)*4]/255};for(let m=0;m<o;m++)for(let v=0;v<r;v++){const g=u(v-1,m-1),f=u(v,m-1),_=u(v+1,m-1),M=u(v-1,m),x=u(v+1,m),C=u(v-1,m+1),y=u(v,m+1),T=u(v+1,m+1),A=_+2*x+T-(g+2*M+C),b=C+2*y+T-(g+2*f+_);let S=-A*t,P=-b*t,L=1;const I=1/Math.hypot(S,P,L);S*=I,P*=I,L*=I;const F=(m*r+v)*4;p[F]=Math.round((S*.5+.5)*255),p[F+1]=Math.round((P*.5+.5)*255),p[F+2]=Math.round((L*.5+.5)*255),p[F+3]=255}return d.putImageData(h,0,0),ln(c,e,i,!1,a,s)}function Q0(n=256,t=3,e=3,i=4,a=null){const s=document.createElement("canvas"),r=document.createElement("canvas"),o=document.createElement("canvas");s.width=s.height=r.width=r.height=o.width=o.height=n;const l=s.getContext("2d"),c=r.getContext("2d"),d=o.getContext("2d"),h=l.createImageData(n,n),p=c.createImageData(n,n),u=d.createImageData(n,n),m=4,v=n/m;for(let g=0;g<n;g++){const f=Math.floor(g/v),_=g%v,M=Math.min(_,v-_),x=.88+ei(f,7,401)*.22,C=ei(f,19,401)*8;for(let y=0;y<n;y++){const T=y/n*6+C,A=g/n*18,b=Sn(T*.7,A*.4,16,3,211)*2.4,S=Math.sin((A*2.2+b*4.5+f*1.7)*Math.PI),P=Sn(T*4,A*.6,32,3,509),L=.5+.35*S+.15*(P-.5),I=M<2.2?M/2.2*.45:1,F=(g*n+y)*4,X=(132+L*44)*x*I,z=(96+L*34)*x*I,K=(62+L*22)*x*I;h.data[F]=Math.min(255,Math.max(0,Math.round(X))),h.data[F+1]=Math.min(255,Math.max(0,Math.round(z))),h.data[F+2]=Math.min(255,Math.max(0,Math.round(K))),h.data[F+3]=255;const G=Math.round(Math.min(255,Math.max(0,(90+L*120)*I)));p.data[F]=p.data[F+1]=p.data[F+2]=G,p.data[F+3]=255;const nt=Math.round(Math.min(255,Math.max(120,218-L*48+(1-I)*35)));u.data[F]=u.data[F+1]=u.data[F+2]=nt,u.data[F+3]=255}}l.putImageData(h,0,0),c.putImageData(p,0,0),d.putImageData(u,0,0),l.fillStyle="#3d362f",c.fillStyle="#353535";for(let g=0;g<m;g++){const f=g*v+v*.5,_=(g*67+24)%n;for(const M of[_,(_+10)%n])l.beginPath(),l.arc(M,f-8,2,0,Math.PI*2),l.fill(),l.beginPath(),l.arc(M,f+8,2,0,Math.PI*2),l.fill(),c.beginPath(),c.arc(M,f-8,2,0,Math.PI*2),c.fill(),c.beginPath(),c.arc(M,f+8,2,0,Math.PI*2),c.fill()}return{name:"woodGrain",size:n,map:ln(s,t,e,!0,i,a),normalMap:Fa(r,1.9,t,e,i,a),roughnessMap:ln(o,t,e,!1,i,a)}}function tg(n=256,t=2,e=3,i=4,a=null){const s=document.createElement("canvas"),r=document.createElement("canvas"),o=document.createElement("canvas");s.width=s.height=r.width=r.height=o.width=o.height=n;const l=s.getContext("2d"),c=r.getContext("2d"),d=o.getContext("2d"),h=l.createImageData(n,n),p=c.createImageData(n,n),u=d.createImageData(n,n);for(let m=0;m<n;m++)for(let v=0;v<n;v++){const g=v/n*14,f=m/n*5,_=Sn(g*.6,f*.8,16,3,701)*1.8,M=Math.abs(Math.sin((g+_)*Math.PI*1.3)),x=Sn(g*2.5,f*3,32,4,911),C=Math.pow(M,.72)*.7+x*.3,y=(m*n+v)*4;h.data[y]=Math.round(58+C*56),h.data[y+1]=Math.round(44+C*44),h.data[y+2]=Math.round(32+C*32),h.data[y+3]=255;const T=Math.round(45+C*195);p.data[y]=p.data[y+1]=p.data[y+2]=T,p.data[y+3]=255;const A=Math.round(235-C*40);u.data[y]=u.data[y+1]=u.data[y+2]=A,u.data[y+3]=255}return l.putImageData(h,0,0),c.putImageData(p,0,0),d.putImageData(u,0,0),{name:"bark",size:n,map:ln(s,t,e,!0,i,a),normalMap:Fa(r,2.5,t,e,i,a),roughnessMap:ln(o,t,e,!1,i,a)}}function eg(n=256,t=3,e=3,i=4,a=null){const s=document.createElement("canvas"),r=document.createElement("canvas"),o=document.createElement("canvas");s.width=s.height=r.width=r.height=o.width=o.height=n;const l=s.getContext("2d"),c=r.getContext("2d"),d=o.getContext("2d"),h=l.createImageData(n,n),p=c.createImageData(n,n),u=d.createImageData(n,n);for(let m=0;m<n;m++)for(let v=0;v<n;v++){const g=v/n*8,f=m/n*8,_=Sn(g,f,8,4,1201),M=Sn(g*4,f*4,32,3,1409),x=xn(_*.65+M*.35),C=(m*n+v)*4;h.data[C]=Math.round(48+x*52),h.data[C+1]=Math.round(86+x*68),h.data[C+2]=Math.round(38+x*30),h.data[C+3]=255;const y=Math.round(60+x*185);p.data[C]=p.data[C+1]=p.data[C+2]=y,p.data[C+3]=255;const T=Math.round(245-x*30);u.data[C]=u.data[C+1]=u.data[C+2]=T,u.data[C+3]=255}return l.putImageData(h,0,0),c.putImageData(p,0,0),d.putImageData(u,0,0),{name:"moss",size:n,map:ln(s,t,e,!0,i,a),normalMap:Fa(r,2.2,t,e,i,a),roughnessMap:ln(o,t,e,!1,i,a)}}function ng(n=256,t=4,e=1,i=4,a=null){const s=document.createElement("canvas"),r=document.createElement("canvas"),o=document.createElement("canvas"),l=document.createElement("canvas");s.width=s.height=r.width=r.height=o.width=o.height=l.width=l.height=n;const c=s.getContext("2d"),d=r.getContext("2d"),h=o.getContext("2d"),p=l.getContext("2d"),u=c.createImageData(n,n),m=d.createImageData(n,n),v=h.createImageData(n,n),g=p.createImageData(n,n),f=6,_=[];for(let M=0;M<f;M++)for(let x=0;x<f;x++)_.push({x:x+.18+ei(x,M,307)*.64,y:M+.18+ei(x,M,613)*.64});for(let M=0;M<n;M++)for(let x=0;x<n;x++){const C=x/n*f,y=M/n*f,T=(Sn(C*1.4,y*1.4,8,3,881)-.5)*.52,A=(Sn(C*1.4+3.1,y*1.4+1.7,8,3,997)-.5)*.52,b=((C+T)%f+f)%f,S=((y+A)%f+f)%f;let P=999,L=999;const I=Math.floor(b),F=Math.floor(S);for(let gt=-1;gt<=1;gt++)for(let Mt=-1;Mt<=1;Mt++){const Et=((I+Mt)%f+f)%f,kt=((F+gt)%f+f)%f,Wt=_[kt*f+Et];let Gt=Wt.x-b,U=Wt.y-S;Gt>f*.5&&(Gt-=f),Gt<-f*.5&&(Gt+=f),U>f*.5&&(U-=f),U<-f*.5&&(U+=f);const de=Math.hypot(Gt,U);de<P?(L=P,P=de):de<L&&(L=de)}const X=xn((L-P)*2.2),z=Math.pow(X,.58),K=.5+.5*Math.sin((y*3.8+A*3.2)*Math.PI),G=Sn(C*3,y*3,16,4,433),nt=xn(z*.72+K*.16+G*.12),st=xn((1-X)*.35+(M/n>.68?(M/n-.68)*1.4:0)*G),V=112+nt*54-st*34,rt=116+nt*52+st*12,ut=122+nt*46-st*42,B=(M*n+x)*4;u.data[B]=Math.round(xn(V/255)*255),u.data[B+1]=Math.round(xn(rt/255)*255),u.data[B+2]=Math.round(xn(ut/255)*255),u.data[B+3]=255;const et=Math.round(nt*255);m.data[B]=m.data[B+1]=m.data[B+2]=et,m.data[B+3]=255;const dt=Math.round(238-nt*36);v.data[B]=v.data[B+1]=v.data[B+2]=dt,v.data[B+3]=255;const tt=Math.round((.35+.65*z)*255);g.data[B]=g.data[B+1]=g.data[B+2]=tt,g.data[B+3]=255}return c.putImageData(u,0,0),d.putImageData(m,0,0),h.putImageData(v,0,0),p.putImageData(g,0,0),{name:"rockCrack",size:n,map:ln(s,t,e,!0,i,a),displacementMap:ln(r,t,e,!1,i,a),normalMap:Fa(r,2.8,t,e,i,a),roughnessMap:ln(o,t,e,!1,i,a),aoMap:ln(l,t,e,!1,i,a)}}function ig(n=128,t=1,e=1,i=4,a=null){const s=document.createElement("canvas");s.width=s.height=n;const r=s.getContext("2d"),o=r.createImageData(n,n);for(let l=0;l<n;l++){const c=l/(n-1),d=Math.min(c,1-c),h=d<.08?.62+d/.08*.38:1;for(let p=0;p<n;p++){const u=p/(n-1),m=Math.min(u,1-u),v=m<.06?.72+m/.06*.28:1,g=.88+.12*Sn(u*6,c*6,8,3,557),f=Math.round(xn(h*v*g)*255),_=(l*n+p)*4;o.data[_]=o.data[_+1]=o.data[_+2]=f,o.data[_+3]=255}}return r.putImageData(o,0,0),ln(s,t,e,!1,i,a)}function Lr(n="leaf",t=256,e=null){const i=document.createElement("canvas");i.width=i.height=t;const a=i.getContext("2d");a.clearRect(0,0,t,t);const s=j0(n==="fern"?9182:n==="vine"?4421:7319);if(n==="leaf"){a.strokeStyle="#3b2e22",a.lineWidth=4,a.beginPath(),a.moveTo(t*.5,t*.96),a.quadraticCurveTo(t*.48,t*.55,t*.52,t*.14),a.stroke();const o=(l,c,d,h,p,u)=>{a.save(),a.translate(l,c),a.rotate(p);const m=a.createLinearGradient(-d,0,d,0);m.addColorStop(0,`rgb(${44+u}, ${98+u}, 42)`),m.addColorStop(.5,`rgb(${74+u}, ${136+u}, 56)`),m.addColorStop(1,`rgb(${52+u}, ${112+u}, 46)`),a.fillStyle=m,a.beginPath(),a.moveTo(0,-h),a.bezierCurveTo(d*.9,-h*.45,d*.9,h*.45,0,h),a.bezierCurveTo(-d*.9,h*.45,-d*.9,-h*.45,0,-h),a.closePath(),a.fill(),a.strokeStyle="rgba(130, 175, 92, 0.45)",a.lineWidth=1.5,a.beginPath(),a.moveTo(0,-h*.85),a.lineTo(0,h*.85),a.stroke(),a.restore()};for(let l=0;l<24;l++){const c=l/24*Math.PI*2+(s()-.5)*.3,d=(.14+s()*.28)*t,h=t*.5+Math.cos(c)*d,p=t*.48+Math.sin(c)*d*.9;o(h,p,t*(.07+s()*.04),t*(.13+s()*.06),c+Math.PI*.5,Math.round((s()-.5)*26))}o(t*.5,t*.44,t*.09,t*.16,.2,8)}else if(n==="fern")for(let l=0;l<5;l++){const c=-Math.PI*.5+(l-2)*.36,d=t*(.76-Math.abs(l-2)*.08);a.save(),a.translate(t*.5,t*.96),a.rotate(c+Math.PI*.5),a.strokeStyle="#3f6e2d",a.lineWidth=3,a.beginPath(),a.moveTo(0,0),a.lineTo(0,-d),a.stroke();const h=12;for(let p=1;p<=h;p++){const u=p/h,m=-d*u,v=t*.14*Math.sin(u*Math.PI*.92),g=t*.032;a.fillStyle=p%2===0?"#4d8a34":"#5ca13e";for(const f of[-1,1])a.beginPath(),a.ellipse(f*v*.55,m,v*.6,g,f*-.25,0,Math.PI*2),a.fill()}a.restore()}else for(let o=0;o<3;o++){const l=t*(.24+o*.26);a.strokeStyle="#3e5c29",a.lineWidth=3,a.beginPath(),a.moveTo(l,0);for(let c=0;c<=t;c+=16)a.lineTo(l+Math.sin(c*.04+o)*10,c);a.stroke();for(let c=0;c<7;c++){const d=t*(.09+c*.12),h=l+Math.sin(d*.04+o)*10+(c%2===0?12:-12);a.save(),a.translate(h,d),a.rotate(c%2===0?.55:-.55),a.fillStyle=c%2===0?"#447e31":"#57963d",a.beginPath(),a.ellipse(0,0,t*.055,t*.085,0,0,Math.PI*2),a.fill(),a.restore()}}const r=new ra(i);return r.wrapS=r.wrapT=kn,r.colorSpace=Ne,r.anisotropy=4,r.needsUpdate=!0,e&&e.push(r),r}function ag(n=256,t=null){const e=document.createElement("canvas");e.width=e.height=n;const i=e.getContext("2d"),a=i.createImageData(n,n),s=a.data;for(let o=0;o<n;o++){const l=o/(n-1)*2-1;for(let c=0;c<n;c++){const d=c/(n-1)*2-1,h=Math.hypot(d,l)||.001,p=d/h,u=l/h,m=-l/h,v=d/h,g=p*.55+m*.45,f=u*.55+v*.45,_=Math.hypot(g,f)||1,M=g/_,x=f/_,C=(Sn(c*.04,o*.04,16,3,271)-.5)*.25,y=(o*n+c)*4;s[y]=Math.round(xn(.5+(M+C)*.45)*255),s[y+1]=Math.round(xn(.5+(x-C)*.45)*255),s[y+2]=Math.round(xn(1-h*.45)*255),s[y+3]=255}}i.putImageData(a,0,0);const r=new ra(e);return r.wrapS=r.wrapT=kn,r.colorSpace=bn,r.needsUpdate=!0,t&&t.push(r),r}function sg(n=128,t=null){const e=document.createElement("canvas");e.width=e.height=n;const i=e.getContext("2d");i.clearRect(0,0,n,n);const a=i.createRadialGradient(n*.5,n*.5,0,n*.5,n*.5,n*.48);a.addColorStop(0,"rgba(255, 255, 255, 0.95)"),a.addColorStop(.32,"rgba(224, 242, 254, 0.72)"),a.addColorStop(.68,"rgba(186, 230, 253, 0.24)"),a.addColorStop(1,"rgba(186, 230, 253, 0.0)"),i.fillStyle=a,i.beginPath(),i.arc(n*.5,n*.5,n*.48,0,Math.PI*2),i.fill();const s=new ra(e);return s.colorSpace=Ne,s.needsUpdate=!0,t&&t.push(s),s}function xn(n){return Math.max(0,Math.min(1,n))}function rg(){return new Ee({uniforms:{uTime:{value:0},uPower:{value:1},uColorCore:{value:new It(6338815)},uColorEdge:{value:new It(1982719)}},vertexShader:`
      varying vec3 vNormal;
      varying vec3 vViewPos;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPosition.xyz;
        vNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uPower;
      uniform vec3 uColorCore;
      uniform vec3 uColorEdge;
      varying vec3 vNormal;
      varying vec3 vViewPos;
      varying vec2 vUv;
      void main() {
        vec3 n = normalize(vNormal);
        vec3 v = normalize(vViewPos);
        float fresnel = pow(1.0 - abs(dot(n, v)), 1.75);
        float axial = sin(vUv.y * 3.14159265);
        float pulse = 0.88 + 0.12 * sin(uTime * 2.6 + vUv.y * 6.0);
        float intensity = (0.28 + 0.72 * fresnel) * (0.45 + 0.55 * axial) * pulse * (0.15 + 0.85 * uPower);
        vec3 col = mix(uColorEdge, uColorCore, 0.4 + 0.6 * axial);
        gl_FragColor = vec4(col * (1.2 + 0.6 * uPower), clamp(intensity * 0.62, 0.0, 0.75));
      }
    `,transparent:!0,blending:Ra,depthWrite:!1,side:le})}function og(n){return new Ee({uniforms:{uTime:{value:0},uFlowStrength:{value:1},uPixelRatio:{value:1},uSprite:{value:n}},vertexShader:`
      attribute vec3 aVelocity;
      attribute float aSeed;
      attribute float aKind;
      attribute float aSize;

      uniform float uTime;
      uniform float uFlowStrength;
      uniform float uPixelRatio;

      varying float vLife;
      varying float vKind;

      void main() {
        float speed = (aKind > 0.5 ? 0.42 : 0.78) * (0.45 + 0.65 * uFlowStrength);
        float t = fract(aSeed + uTime * speed);
        vLife = t;
        vKind = aKind;

        vec3 pos = position;
        if (aKind < 0.5) {
          // Ballistic falling spray droplets + radial splash outward at basin surface
          float fallT = t * 1.15;
          pos += aVelocity * fallT;
          pos.y -= 4.8 * fallT * fallT;
          pos.y = max(0.76, pos.y);
          if (pos.y <= 0.80) {
            float splash = (t - 0.65) * 2.5;
            pos.xz += normalize(aVelocity.xz + vec2(0.001)) * max(0.0, splash) * 0.85;
          }
        } else {
          // Expanding buoyant mist billow rising from basin/outfall impact zone
          pos += aVelocity * (t * 2.1);
          pos.x += sin(uTime * 1.4 + aSeed * 18.0) * 0.45 * t;
          pos.z += cos(uTime * 1.2 + aSeed * 14.0) * 0.45 * t;
        }

        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        float growth = aKind > 0.5 ? (0.7 + t * 2.1) : (0.85 + 0.3 * sin(t * 3.14159));
        float ptSize = aSize * growth * (0.45 + 0.55 * uFlowStrength);
        gl_PointSize = clamp(ptSize * uPixelRatio * (180.0 / max(1.0, -mvPosition.z)), 2.0, 92.0);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      uniform sampler2D uSprite;
      uniform float uFlowStrength;
      varying float vLife;
      varying float vKind;

      void main() {
        vec4 tex = texture2D(uSprite, gl_PointCoord);
        if (tex.a < 0.02) discard;

        float fade = sin(clamp(vLife, 0.0, 1.0) * 3.14159265);
        float baseAlpha = vKind > 0.5 ? 0.34 : 0.62;
        vec3 col = vKind > 0.5 ? vec3(0.88, 0.95, 1.0) : vec3(0.78, 0.93, 1.0);
        float alpha = tex.a * fade * baseAlpha * clamp(uFlowStrength, 0.15, 1.25);
        gl_FragColor = vec4(col, alpha);
      }
    `,transparent:!0,depthWrite:!1,blending:xi})}function Ir(n=16772034,t=.24){return new Ee({uniforms:{uColor:{value:new It(n)},uIntensity:{value:t},uTime:{value:0}},vertexShader:`
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mvPosition.xyz;
        vNormalView = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uIntensity;
      uniform float uTime;
      varying vec3 vNormalView;
      varying vec3 vViewPos;
      varying vec2 vUv;

      void main() {
        vec3 n = normalize(vNormalView);
        vec3 v = normalize(vViewPos);
        // Strongest along cone center axis, smoothly fading toward grazing edges
        float facing = pow(abs(dot(n, v)), 1.65);
        // Cone UV y = 1 at apex (lantern bulb), 0 at base
        float verticalFade = smoothstep(0.0, 0.85, vUv.y) * (1.0 - smoothstep(0.92, 1.0, vUv.y) * 0.25);
        float hazeWave = 0.92 + 0.08 * sin(uTime * 1.1 + vUv.y * 6.0);
        float alpha = facing * verticalFade * uIntensity * hazeWave;
        gl_FragColor = vec4(uColor * (1.15 + facing * 0.35), clamp(alpha, 0.0, 0.42));
      }
    `,transparent:!0,blending:Ra,depthWrite:!1,side:le})}const lg={name:"VolumetricLightShader",defines:{VOLUMETRIC_SAMPLES:24},uniforms:{tDiffuse:{value:null},tDepth:{value:null},uLightScreenPos:{value:new W(.75,.78)},uCamDotSun:{value:.5},uDensity:{value:.92},uDecay:{value:.94},uWeight:{value:.32},uExposure:{value:.26},uSunColor:{value:new It(16773590)}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform sampler2D tDepth;
    uniform vec2 uLightScreenPos;
    uniform float uCamDotSun;
    uniform float uDensity;
    uniform float uDecay;
    uniform float uWeight;
    uniform float uExposure;
    uniform vec3 uSunColor;

    varying vec2 vUv;

    void main() {
      vec4 base = texture2D(tDiffuse, vUv);
      float forwardVis = smoothstep(0.0, 0.35, uCamDotSun);
      if (forwardVis <= 0.001) {
        gl_FragColor = base;
        return;
      }

      const int SAMPLES = VOLUMETRIC_SAMPLES;
      vec2 deltaTexCoord = (vUv - uLightScreenPos) * (uDensity / float(SAMPLES));
      vec2 coord = vUv;
      float illuminationDecay = 1.0;
      vec3 accum = vec3(0.0);

      for (int i = 0; i < SAMPLES; i++) {
        coord -= deltaTexCoord;
        vec2 clampedCoord = clamp(coord, vec2(0.001), vec2(0.999));
        float depth = texture2D(tDepth, clampedCoord).r;
        // Sky / open air has depth near 1.0; solid structures occlude shafts
        float skyMask = smoothstep(0.965, 0.998, depth);
        vec3 sampleCol = texture2D(tDiffuse, clampedCoord).rgb * skyMask;
        sampleCol *= illuminationDecay * uWeight;
        accum += sampleCol;
        illuminationDecay *= uDecay;
      }

      // Distance falloff from light screen position
      float sunDist = length(vUv - uLightScreenPos);
      float radialFade = 1.0 - smoothstep(0.18, 1.25, sunDist);
      vec3 shaft = accum * uExposure * forwardVis * radialFade * uSunColor;

      gl_FragColor = vec4(base.rgb + shaft, base.a);
    }
  `},fe={cache:{},textures:[],animatedNormals:[],vaporSpriteTex:null,mistDropletTex:null,waterFlowMap:null,waterNormalTex:null,proceduralRegistry:{},maxAnisotropy:4,init(n){if(Object.keys(this.cache).length>0)return;n&&n.capabilities&&(this.maxAnisotropy=Math.min(4,n.capabilities.getMaxAnisotropy()||4));const t=this._makeConcreteMaps("#cfd5dc","#b6bec7","#9aa3ae",256,3,3),e=this._makeConcreteMaps("#dfe4ea","#c7ced6","#adb6c2",256,6,4),i=this._makeHatchTexture("#e2e7ed","#9aa4b2",256,4,4),a=this._makeMachinedCutTexture("#b9c3cf","#8c97a6",256,3,3),s=ig(128,1,1,this.maxAnisotropy,this.textures),r=this._makeBrushedMetalMaps("#8f9ca9","#778391",256,.8,2,2),o=this._makeBrushedMetalMaps("#cad4de","#aebac7",256,.5,3,3),l=this._makeCastMetalMaps("#44505e","#323c47",128,1.4,2,2),c=this._makeEnamelMaps("#355f87","#2a4d6f",128,2,2),d=this._makeEnamelMaps("#294d6f","#1e3c58",128,2,2),h=this._makeEnamelMaps("#de9f26","#c58818",128,2,2),p=this._makeCoilMaps("#cf733d","#9e4d22",128,3,3),u=this._makeLaminationMaps("#3a4552","#232a33",128,4,4),m=this._makeCorrugatedMaps("#44586c","#243240",128,8,3),v=this._makeSidingMaps("#d8dfe6","#b7c1cc",128,6,2),g=this._makePipeCladMaps(128,4,1);this.waterNormalTex=this._makeWaterNormalMap(128),this.animatedNormals.push(this.waterNormalTex),this.waterFlowMap=ag(256,this.textures),this.vaporSpriteTex=this._makeVaporSpriteTexture(128),this.mistDropletTex=sg(128,this.textures);const f=this._makeCastMetalMaps("#2d3136","#1e2125",128,2,2,2),_=this._makeCastMetalMaps("#7f8b97","#66727e",128,2.4,8,8),M=this._makeConcreteMaps("#dde3ea","#cbd3dc","#b4bec9",128,8,6),x=Q0(256,3,2,this.maxAnisotropy,this.textures),C=tg(256,2,3,this.maxAnisotropy,this.textures),y=eg(256,3,3,this.maxAnisotropy,this.textures),T=ng(256,4,1,this.maxAnisotropy,this.textures),A=Lr("leaf",256,this.textures),b=Lr("fern",256,this.textures),S=Lr("vine",256,this.textures);this.proceduralRegistry={woodGrain:{width:x.size,height:x.size,map:x.map,normalMap:x.normalMap,roughnessMap:x.roughnessMap},bark:{width:C.size,height:C.size,map:C.map,normalMap:C.normalMap,roughnessMap:C.roughnessMap},moss:{width:y.size,height:y.size,map:y.map,normalMap:y.normalMap,roughnessMap:y.roughnessMap},rockCrack:{width:T.size,height:T.size,map:T.map,displacementMap:T.displacementMap,normalMap:T.normalMap,aoMap:T.aoMap}},this.cache={concrete:new ne({map:t.map,normalMap:t.normalMap,normalScale:new W(.55,.55),roughnessMap:t.roughnessMap,roughness:.92,metalness:.04,aoMap:s,aoMapIntensity:.45,side:le}),concreteDark:new ne({map:t.map,color:10661047,normalMap:t.normalMap,normalScale:new W(.5,.5),roughness:.9,metalness:.05,aoMap:s,aoMapIntensity:.55,side:le}),concreteCut:new ne({map:i,normalMap:t.normalMap,normalScale:new W(.3,.3),roughness:.84,metalness:.05,side:le}),metalCut:new ne({map:a,roughness:.32,metalness:.78,side:le}),towerConcrete:new ne({map:e.map,normalMap:e.normalMap,normalScale:new W(.5,.5),roughnessMap:e.roughnessMap,roughness:.88,metalness:.03,aoMap:s,aoMapIntensity:.4,side:le}),steelLiner:new ne({map:r.map,color:7767445,normalMap:v.normalMap,normalScale:new W(.28,.28),roughness:.44,metalness:.7,side:le}),steelForged:new ne({map:r.map,normalMap:r.normalMap,normalScale:new W(.35,.35),roughnessMap:r.roughnessMap,roughness:.38,metalness:.82,side:le}),steelLight:new ne({map:o.map,normalMap:o.normalMap,normalScale:new W(.22,.22),roughnessMap:o.roughnessMap,roughness:.28,metalness:.86,side:le}),steelDark:new ne({map:l.map,normalMap:l.normalMap,normalScale:new W(.45,.45),roughness:.46,metalness:.74,side:le}),chrome:new qe({color:15134197,normalMap:o.normalMap,normalScale:new W(.08,.08),roughness:.14,metalness:.95,clearcoat:.25,clearcoatRoughness:.12}),statorCore:new ne({map:u.map,normalMap:u.normalMap,normalScale:new W(.7,.7),roughness:.34,metalness:.82,side:le}),turbineBlue:new qe({map:c.map,normalMap:c.normalMap,normalScale:new W(.22,.22),roughness:.34,metalness:.36,clearcoat:.48,clearcoatRoughness:.24,side:le}),generatorBlue:new qe({map:d.map,normalMap:d.normalMap,normalScale:new W(.22,.22),roughness:.32,metalness:.38,clearcoat:.52,clearcoatRoughness:.22,side:le}),craneYellow:new qe({map:h.map,normalMap:h.normalMap,normalScale:new W(.18,.18),roughness:.38,metalness:.25,clearcoat:.35,clearcoatRoughness:.28}),copper:new ne({map:p.map,normalMap:p.normalMap,normalScale:new W(.45,.45),roughness:.24,metalness:.9}),brass:new ne({color:13675858,normalMap:o.normalMap,normalScale:new W(.18,.18),roughness:.26,metalness:.86}),zircaloy:new ne({map:o.map,color:12766422,normalMap:o.normalMap,normalScale:new W(.12,.12),roughness:.24,metalness:.88,side:le}),uo2Pellet:new ne({map:f.map,normalMap:f.normalMap,normalScale:new W(.55,.55),roughness:.58,metalness:.28}),controlRod:new ne({color:2766146,normalMap:o.normalMap,normalScale:new W(.14,.14),roughness:.28,metalness:.82}),coreGlow:new ne({color:3907327,emissive:1929446,emissiveIntensity:.65,roughness:.2,metalness:.1,transparent:!0,opacity:.55,depthWrite:!1}),heaterGlow:new ne({color:16740408,emissive:15089424,emissiveIntensity:.9,roughness:.28,metalness:.35}),hazardRed:new qe({color:14235689,roughness:.35,metalness:.2,clearcoat:.4}),porcelain:new qe({color:14082540,roughness:.16,metalness:.05,clearcoat:.85,clearcoatRoughness:.08}),pipeHot:new qe({color:14042407,normalMap:g.normalMap,normalScale:new W(.28,.28),roughness:.32,metalness:.42,clearcoat:.32,clearcoatRoughness:.26}),pipeCold:new qe({color:3498946,normalMap:g.normalMap,normalScale:new W(.28,.28),roughness:.32,metalness:.42,clearcoat:.32,clearcoatRoughness:.26}),pipeSteam:new qe({color:14259230,normalMap:g.normalMap,normalScale:new W(.28,.28),roughness:.3,metalness:.46,clearcoat:.35,clearcoatRoughness:.24}),pipeFeed:new qe({color:1804963,normalMap:g.normalMap,normalScale:new W(.28,.28),roughness:.32,metalness:.42,clearcoat:.32,clearcoatRoughness:.26}),pipeCoolingCold:new qe({color:3045560,normalMap:g.normalMap,normalScale:new W(.25,.25),roughness:.34,metalness:.38,clearcoat:.28,clearcoatRoughness:.28}),pipeCoolingWarm:new qe({color:6068944,normalMap:g.normalMap,normalScale:new W(.25,.25),roughness:.34,metalness:.38,clearcoat:.28,clearcoatRoughness:.28}),waterPrimary:new qe({color:3900150,normalMap:this.waterNormalTex,normalScale:new W(.35,.35),roughness:.08,metalness:.05,clearcoat:.9,clearcoatRoughness:.1,transparent:!0,opacity:.28,depthWrite:!1}),waterCool:new qe({color:2258869,normalMap:this.waterNormalTex,normalScale:new W(.55,.55),roughness:.06,metalness:.08,clearcoat:1,clearcoatRoughness:.06,transparent:!0,opacity:.68}),steamSpace:new ne({color:16317180,roughness:.55,metalness:0,transparent:!0,opacity:.24,depthWrite:!1}),glassCut:new qe({color:14412542,roughness:.08,metalness:.08,clearcoat:1,clearcoatRoughness:.05,transparent:!0,opacity:.28,side:le,depthWrite:!1}),fillPack:new ne({map:m.map,normalMap:m.normalMap,normalScale:new W(.85,.85),roughness:.72,metalness:.15,side:le}),groundPad:new ne({map:M.map,normalMap:M.normalMap,normalScale:new W(.3,.3),aoMap:s,aoMapIntensity:.35,roughness:.92,metalness:.02}),asphalt:new ne({map:_.map,normalMap:_.normalMap,normalScale:new W(.45,.45),roughness:.9,metalness:.02}),roadLine:new ne({color:15857145,roughness:.75,metalness:0}),grass:new ne({color:8823679,map:y.map,normalMap:y.normalMap,normalScale:new W(.35,.35),roughness:.95,metalness:0}),buildingWall:new ne({map:v.map,normalMap:v.normalMap,normalScale:new W(.45,.45),aoMap:s,aoMapIntensity:.4,roughness:.64,metalness:.18,side:le}),roofSteel:new ne({map:v.map,color:7964566,normalMap:v.normalMap,normalScale:new W(.4,.4),roughness:.48,metalness:.52,side:le}),switchyard:new ne({map:l.map,color:6056310,normalMap:l.normalMap,normalScale:new W(.35,.35),roughness:.45,metalness:.58}),rockEmbankment:new ne({map:T.map,displacementMap:T.displacementMap,displacementScale:.95,displacementBias:-.45,normalMap:T.normalMap,normalScale:new W(1.25,1.25),roughnessMap:T.roughnessMap,roughness:.92,metalness:.04,aoMap:T.aoMap,aoMapIntensity:.72,side:le}),woodDeck:new ne({map:x.map,normalMap:x.normalMap,normalScale:new W(.85,.85),roughnessMap:x.roughnessMap,roughness:.82,metalness:.04}),treeBark:new ne({map:C.map,normalMap:C.normalMap,normalScale:new W(1.1,1.1),roughnessMap:C.roughnessMap,roughness:.92,metalness:.02}),mossPatch:new ne({map:y.map,normalMap:y.normalMap,normalScale:new W(.95,.95),roughnessMap:y.roughnessMap,roughness:.95,metalness:0}),foliageLeaf:new ne({map:A,alphaTest:.5,transparent:!1,side:le,roughness:.78,metalness:.02}),foliageFern:new ne({map:b,alphaTest:.5,transparent:!1,side:le,roughness:.76,metalness:.02}),foliageVine:new ne({map:S,alphaTest:.5,transparent:!1,side:le,roughness:.78,metalness:.02}),lanternEmissiveWarm:new ne({color:16774620,emissive:16761192,emissiveIntensity:3.2,roughness:.15,metalness:.1}),lanternEmissiveCool:new ne({color:15136767,emissive:8246268,emissiveIntensity:2.8,roughness:.15,metalness:.1}),beaconEmissiveRed:new ne({color:16739162,emissive:16722719,emissiveIntensity:3.8,roughness:.18,metalness:.1})}},createCherenkovMaterial:rg,_configureTex(n,t=1,e=1,i=!0){return ln(n,t,e,i,this.maxAnisotropy,this.textures)},_heightToNormalTex(n,t=1.6,e=1,i=1){return Fa(n,t,e,i,this.maxAnisotropy,this.textures)},_makeConcreteMaps(n,t,e,i,a,s){const r=document.createElement("canvas"),o=document.createElement("canvas"),l=document.createElement("canvas");r.width=r.height=o.width=o.height=l.width=l.height=i;const c=r.getContext("2d"),d=o.getContext("2d"),h=l.getContext("2d");c.fillStyle=n,c.fillRect(0,0,i,i),d.fillStyle="#909090",d.fillRect(0,0,i,i),h.fillStyle="#dcdcdc",h.fillRect(0,0,i,i);for(let u=0;u<4800;u++){const m=Math.random()*i,v=Math.random()*i,g=1+Math.random()*3.5,f=Math.random()>.45;c.globalAlpha=.08+Math.random()*.22,c.fillStyle=f?t:"#ffffff",c.fillRect(m,v,g,g),d.globalAlpha=.14,d.fillStyle=f?"#646464":"#b8b8b8",d.fillRect(m,v,g,g),h.globalAlpha=.15,h.fillStyle=f?"#f0f0f0":"#c0c0c0",h.fillRect(m,v,g,g)}c.globalAlpha=.24,d.globalAlpha=.65,c.strokeStyle=e,d.strokeStyle="#383838",c.lineWidth=1.5,d.lineWidth=2;const p=i/4;for(let u=0;u<i;u+=p){c.beginPath(),c.moveTo(0,u),c.lineTo(i,u),c.stroke(),c.beginPath(),c.moveTo(u,0),c.lineTo(u,i),c.stroke(),d.beginPath(),d.moveTo(0,u),d.lineTo(i,u),d.stroke(),d.beginPath(),d.moveTo(u,0),d.lineTo(u,i),d.stroke();for(let m=0;m<i;m+=p)c.fillStyle=e,d.fillStyle="#2a2a2a",c.beginPath(),c.arc(u+p*.2,m+p*.5,2.2,0,Math.PI*2),c.fill(),c.beginPath(),c.arc(u+p*.8,m+p*.5,2.2,0,Math.PI*2),c.fill(),d.beginPath(),d.arc(u+p*.2,m+p*.5,2.5,0,Math.PI*2),d.fill(),d.beginPath(),d.arc(u+p*.8,m+p*.5,2.5,0,Math.PI*2),d.fill()}return c.globalAlpha=1,d.globalAlpha=1,h.globalAlpha=1,{map:this._configureTex(r,a,s,!0),normalMap:this._heightToNormalTex(o,1.35,a,s),roughnessMap:this._configureTex(l,a,s,!1)}},_makeBrushedMetalMaps(n,t,e,i,a,s){const r=document.createElement("canvas"),o=document.createElement("canvas"),l=document.createElement("canvas");r.width=r.height=o.width=o.height=l.width=l.height=e;const c=r.getContext("2d"),d=o.getContext("2d"),h=l.getContext("2d");c.fillStyle=n,c.fillRect(0,0,e,e),d.fillStyle="#808080",d.fillRect(0,0,e,e),h.fillStyle="#989898",h.fillRect(0,0,e,e);for(let p=0;p<1400;p++){const u=Math.random()*e,m=Math.random()*e,v=30+Math.random()*(e*.65),g=Math.random()>.5;c.globalAlpha=.08+Math.random()*.14,c.fillStyle=g?"#e2e8f0":t,c.fillRect(m,u,v,1),d.globalAlpha=.14,d.fillStyle=g?"#a8a8a8":"#5e5e5e",d.fillRect(m,u,v,1),h.globalAlpha=.18,h.fillStyle=g?"#707070":"#bcbcbc",h.fillRect(m,u,v,1)}c.globalAlpha=.16,d.globalAlpha=.45;for(let p=e*.25;p<e;p+=e*.5)c.fillStyle=t,c.fillRect(0,p-1.5,e,3),d.fillStyle="#b4b4b4",d.fillRect(0,p-1.5,e,3);return c.globalAlpha=1,d.globalAlpha=1,h.globalAlpha=1,{map:this._configureTex(r,a,s,!0),normalMap:this._heightToNormalTex(o,i,a,s),roughnessMap:this._configureTex(l,a,s,!1)}},_makeCastMetalMaps(n,t,e,i,a,s){const r=document.createElement("canvas"),o=document.createElement("canvas");r.width=r.height=o.width=o.height=e;const l=r.getContext("2d"),c=o.getContext("2d");l.fillStyle=n,l.fillRect(0,0,e,e),c.fillStyle="#808080",c.fillRect(0,0,e,e);for(let d=0;d<3200;d++){const h=Math.random()*e,p=Math.random()*e,u=1+Math.random()*2.2,m=Math.random()>.5;l.globalAlpha=.14,l.fillStyle=m?"#ffffff":t,l.fillRect(h,p,u,u),c.globalAlpha=.22,c.fillStyle=m?"#b0b0b0":"#505050",c.fillRect(h,p,u,u)}return{map:this._configureTex(r,a,s,!0),normalMap:this._heightToNormalTex(o,i,a,s)}},_makeEnamelMaps(n,t,e,i,a){const s=document.createElement("canvas"),r=document.createElement("canvas");s.width=s.height=r.width=r.height=e;const o=s.getContext("2d"),l=r.getContext("2d");o.fillStyle=n,o.fillRect(0,0,e,e),l.fillStyle="#808080",l.fillRect(0,0,e,e);for(let c=0;c<1600;c++){const d=Math.random()*e,h=Math.random()*e;l.globalAlpha=.08,l.fillStyle=Math.random()>.5?"#969696":"#6a6a6a",l.fillRect(d,h,2,2)}o.globalAlpha=.28,o.strokeStyle=t,o.lineWidth=1.5,l.globalAlpha=.55,l.strokeStyle="#3c3c3c",l.lineWidth=2;for(let c=0;c<e;c+=e/2)o.strokeRect(c+1,1,e/2-2,e-2),l.strokeRect(c+1,1,e/2-2,e-2);return{map:this._configureTex(s,i,a,!0),normalMap:this._heightToNormalTex(r,.9,i,a)}},_makeCoilMaps(n,t,e,i,a){const s=document.createElement("canvas"),r=document.createElement("canvas");s.width=s.height=r.width=r.height=e;const o=s.getContext("2d"),l=r.getContext("2d");o.fillStyle=n,o.fillRect(0,0,e,e),l.fillStyle="#808080",l.fillRect(0,0,e,e);const c=8;for(let d=0;d<e;d+=c){const h=o.createLinearGradient(0,d,0,d+c);h.addColorStop(0,t),h.addColorStop(.5,n),h.addColorStop(1,t),o.fillStyle=h,o.fillRect(0,d,e,c);const p=l.createLinearGradient(0,d,0,d+c);p.addColorStop(0,"#383838"),p.addColorStop(.5,"#e0e0e0"),p.addColorStop(1,"#383838"),l.fillStyle=p,l.fillRect(0,d,e,c)}return{map:this._configureTex(s,i,a,!0),normalMap:this._heightToNormalTex(r,1.4,i,a)}},_makeLaminationMaps(n,t,e,i,a){const s=document.createElement("canvas"),r=document.createElement("canvas");s.width=s.height=r.width=r.height=e;const o=s.getContext("2d"),l=r.getContext("2d");o.fillStyle=n,o.fillRect(0,0,e,e),l.fillStyle="#909090",l.fillRect(0,0,e,e);for(let c=0;c<e;c+=4)o.fillStyle=c%8===0?t:n,o.fillRect(0,c,e,2),l.fillStyle=c%8===0?"#303030":"#c8c8c8",l.fillRect(0,c,e,2);return{map:this._configureTex(s,i,a,!0),normalMap:this._heightToNormalTex(r,1.5,i,a)}},_makeCorrugatedMaps(n,t,e,i,a){const s=document.createElement("canvas"),r=document.createElement("canvas");s.width=s.height=r.width=r.height=e;const o=s.getContext("2d"),l=r.getContext("2d");o.fillStyle=n,o.fillRect(0,0,e,e),l.fillStyle="#606060",l.fillRect(0,0,e,e),o.strokeStyle=t,o.lineWidth=3,l.strokeStyle="#e8e8e8",l.lineWidth=3.5;for(let c=-e;c<e*2;c+=16)o.beginPath(),o.moveTo(c,0),o.lineTo(c+e,e),o.stroke(),o.beginPath(),o.moveTo(c+e,0),o.lineTo(c,e),o.stroke(),l.beginPath(),l.moveTo(c,0),l.lineTo(c+e,e),l.stroke(),l.beginPath(),l.moveTo(c+e,0),l.lineTo(c,e),l.stroke();return{map:this._configureTex(s,i,a,!0),normalMap:this._heightToNormalTex(r,2.1,i,a)}},_makeSidingMaps(n,t,e,i,a){const s=document.createElement("canvas"),r=document.createElement("canvas");s.width=s.height=r.width=r.height=e;const o=s.getContext("2d"),l=r.getContext("2d");for(let c=0;c<e;c+=16){const d=o.createLinearGradient(c,0,c+16,0);d.addColorStop(0,t),d.addColorStop(.35,n),d.addColorStop(.75,n),d.addColorStop(1,t),o.fillStyle=d,o.fillRect(c,0,16,e);const h=l.createLinearGradient(c,0,c+16,0);h.addColorStop(0,"#454545"),h.addColorStop(.4,"#d8d8d8"),h.addColorStop(.7,"#d8d8d8"),h.addColorStop(1,"#454545"),l.fillStyle=h,l.fillRect(c,0,16,e)}return{map:this._configureTex(s,i,a,!0),normalMap:this._heightToNormalTex(r,1.4,i,a)}},_makePipeCladMaps(n,t,e){const i=document.createElement("canvas");i.width=i.height=n;const a=i.getContext("2d");a.fillStyle="#808080",a.fillRect(0,0,n,n),a.fillStyle="#383838";for(let s=0;s<n;s+=64)a.fillRect(s,0,3,n);a.fillStyle="#b5b5b5";for(let s=3;s<n;s+=64)a.fillRect(s,0,2,n);return{normalMap:this._heightToNormalTex(i,1.2,t,e)}},_makeWaterNormalMap(n){const t=document.createElement("canvas");t.width=t.height=n;const e=t.getContext("2d"),i=e.createImageData(n,n),a=i.data,s=Math.PI*2;for(let r=0;r<n;r++)for(let o=0;o<n;o++){const l=o/n*s,c=r/n*s,d=Math.sin(l*3+c*2)*.35,h=Math.cos(l*5-c*4)*.25,p=Math.sin(l*8+c*7)*.15,u=Math.round((.5+(d+h+p)*.45)*255),m=(r*n+o)*4;a[m]=a[m+1]=a[m+2]=u,a[m+3]=255}return e.putImageData(i,0,0),this._heightToNormalTex(t,1.5,4,4)},_makeVaporSpriteTexture(n){const t=document.createElement("canvas");t.width=t.height=n;const e=t.getContext("2d");e.clearRect(0,0,n,n);const i=[[.5,.56,.46,"118,140,166",.78],[.36,.52,.34,"165,182,202",.52],[.64,.54,.33,"156,174,195",.52],[.48,.44,.36,"232,238,246",.72],[.44,.36,.28,"255,255,255",.85],[.58,.4,.26,"255,255,255",.78]];for(const[s,r,o,l,c]of i){const d=s*n,h=r*n,p=o*n,u=e.createRadialGradient(d,h,0,d,h,p);u.addColorStop(0,`rgba(${l},${c})`),u.addColorStop(.5,`rgba(${l},${c*.62})`),u.addColorStop(.84,`rgba(${l},${c*.16})`),u.addColorStop(1,`rgba(${l},0)`),e.fillStyle=u,e.beginPath(),e.arc(d,h,p,0,Math.PI*2),e.fill()}const a=new ra(t);return a.colorSpace=Ne,this.textures.push(a),a},_makeHatchTexture(n,t,e,i=2,a=2){const s=document.createElement("canvas");s.width=s.height=e;const r=s.getContext("2d");r.fillStyle=n,r.fillRect(0,0,e,e),r.strokeStyle=t,r.lineWidth=3;for(let o=-e;o<e*2;o+=18)r.beginPath(),r.moveTo(o,0),r.lineTo(o+e,e),r.stroke();return this._configureTex(s,i,a,!0)},_makeMachinedCutTexture(n,t,e,i=2,a=2){const s=document.createElement("canvas");s.width=s.height=e;const r=s.getContext("2d");r.fillStyle=n,r.fillRect(0,0,e,e),r.strokeStyle=t,r.lineWidth=2;for(let o=-e;o<e*2;o+=14)r.beginPath(),r.moveTo(o,0),r.lineTo(o+e,e),r.stroke();return this._configureTex(s,i,a,!0)}};let Ca=!1;const cg=`
	#define PCSS_LIGHT_SIZE 0.022
	#define PCSS_BLOCKER_SAMPLES 8
	#define PCSS_PCF_SAMPLES 10

	vec2 pcssPoissonDisk[16];
	void pcssInitPoisson() {
		pcssPoissonDisk[0]  = vec2( -0.94201624, -0.39906216 );
		pcssPoissonDisk[1]  = vec2(  0.94558609, -0.76890725 );
		pcssPoissonDisk[2]  = vec2( -0.09418410, -0.92938870 );
		pcssPoissonDisk[3]  = vec2(  0.34495938,  0.29387760 );
		pcssPoissonDisk[4]  = vec2( -0.91588581,  0.45771432 );
		pcssPoissonDisk[5]  = vec2( -0.81544232, -0.87912464 );
		pcssPoissonDisk[6]  = vec2( -0.38277543,  0.27676845 );
		pcssPoissonDisk[7]  = vec2(  0.97484398,  0.75648379 );
		pcssPoissonDisk[8]  = vec2(  0.44323325, -0.97511554 );
		pcssPoissonDisk[9]  = vec2(  0.53742981, -0.47373420 );
		pcssPoissonDisk[10] = vec2( -0.26496911, -0.41893023 );
		pcssPoissonDisk[11] = vec2(  0.79197514,  0.19090188 );
		pcssPoissonDisk[12] = vec2( -0.24188840,  0.99706507 );
		pcssPoissonDisk[13] = vec2( -0.81409955,  0.91437590 );
		pcssPoissonDisk[14] = vec2(  0.19984126,  0.78641367 );
		pcssPoissonDisk[15] = vec2(  0.14383161, -0.14100790 );
	}

	float pcssGradientNoise( vec2 screenPos ) {
		vec3 magic = vec3( 0.06711056, 0.00583715, 52.9829189 );
		return fract( magic.z * fract( dot( screenPos, magic.xy ) ) );
	}

	float pcssFindBlocker( sampler2D shadowMap, vec2 uv, float zReceiver, float searchRadius, float rotAngle ) {
		float blockerSum = 0.0;
		float numBlockers = 0.0;
		float s = sin( rotAngle );
		float c = cos( rotAngle );
		mat2 rot = mat2( c, -s, s, c );

		for ( int i = 0; i < PCSS_BLOCKER_SAMPLES; i++ ) {
			vec2 offset = ( rot * pcssPoissonDisk[ i ] ) * searchRadius;
			float shadowMapDepth = unpackRGBAToDepth( texture2D( shadowMap, clamp( uv + offset, vec2( 0.001 ), vec2( 0.999 ) ) ) );
			if ( shadowMapDepth < zReceiver ) {
				blockerSum += shadowMapDepth;
				numBlockers += 1.0;
			}
		}
		if ( numBlockers < 0.5 ) return -1.0;
		return blockerSum / numBlockers;
	}

	float pcssFilter( sampler2D shadowMap, vec2 uv, float zReceiver, float filterRadius, float rotAngle ) {
		float sum = 0.0;
		float s = sin( rotAngle );
		float c = cos( rotAngle );
		mat2 rot = mat2( c, -s, s, c );

		for ( int i = 0; i < PCSS_PCF_SAMPLES; i++ ) {
			vec2 offset = ( rot * pcssPoissonDisk[ i ] ) * filterRadius;
			sum += texture2DCompare( shadowMap, clamp( uv + offset, vec2( 0.001 ), vec2( 0.999 ) ), zReceiver );
		}
		return sum / float( PCSS_PCF_SAMPLES );
	}
`;function dg(){if(Ca)return!0;const n=Yt.shadowmap_pars_fragment;if(!n||n.includes("pcssFindBlocker"))return Ca=!0,!0;const t="float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {";if(!n.includes(t))return console.warn("[PCSS] Could not locate getShadow signature in ShaderChunk.shadowmap_pars_fragment"),!1;const e="#if defined( SHADOWMAP_TYPE_PCF )",i="#elif defined( SHADOWMAP_TYPE_VSM )",a=n.indexOf(e),s=n.indexOf(i);if(a===-1||s===-1||s<=a)return console.warn("[PCSS] Could not locate PCF/VSM block in ShaderChunk.shadowmap_pars_fragment"),!1;let o=n.slice(0,a)+`#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT )

			pcssInitPoisson();
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float rotAngle = pcssGradientNoise( gl_FragCoord.xy ) * 6.2831853;
			float searchRadius = PCSS_LIGHT_SIZE * max( 1.0, shadowRadius * 0.45 );
			float avgBlockerDepth = pcssFindBlocker( shadowMap, shadowCoord.xy, shadowCoord.z, searchRadius, rotAngle );

			if ( avgBlockerDepth < 0.0 ) {
				shadow = 1.0;
			} else {
				float penumbraRatio = clamp( ( shadowCoord.z - avgBlockerDepth ) / max( avgBlockerDepth, 0.001 ), 0.0, 1.0 );
				float filterRadius = clamp( penumbraRatio * PCSS_LIGHT_SIZE * 2.4 + texelSize.x * 1.1, texelSize.x * 1.0, texelSize.x * 16.0 );
				shadow = pcssFilter( shadowMap, shadowCoord.xy, shadowCoord.z, filterRadius, rotAngle );
			}

		`+n.slice(s);return o=o.replace(t,`${cg}

	${t}`),Yt.shadowmap_pars_fragment=o,Ca=!0,!0}function hc(n,t,e,i=2048){if(!n)return;n.castShadow=!0,(n.shadow.mapSize.width!==i||n.shadow.mapSize.height!==i)&&(n.shadow.mapSize.set(i,i),n.shadow.map&&(n.shadow.map.dispose(),n.shadow.map=null)),n.position.set(t.x+e*.84,t.y+e*1.28,t.z+e*.88),n.target.position.copy(t),n.target.updateMatrixWorld();const a=e*1.08;n.shadow.camera.left=-a,n.shadow.camera.right=a,n.shadow.camera.top=a,n.shadow.camera.bottom=-a,n.shadow.camera.near=Math.max(1,e*.08),n.shadow.camera.far=e*4.5,n.shadow.bias=-35e-5,n.shadow.normalBias=.028,n.shadow.radius=2.4,n.shadow.camera.updateProjectionMatrix()}function hg(n=null){return{active:Ca&&(!n||n.shadowMap.enabled),shadowChunkPatched:Ca,blockerSamples:12,pcfSamples:16,shadowMapEnabled:n?!!n.shadowMap.enabled:!0,shadowMapType:n?n.shadowMap.type:Co}}class Xs extends j{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new en;const i=this,a=e.color!==void 0?new It(e.color):new It(8355711),s=e.textureWidth||512,r=e.textureHeight||512,o=e.clipBias||0,l=e.shader||Xs.ReflectorShader,c=e.multisample!==void 0?e.multisample:4,d=new Qn,h=new R,p=new R,u=new R,m=new ae,v=new R(0,0,-1),g=new ve,f=new R,_=new R,M=new ve,x=new ae,C=this.camera,y=new Je(s,r,{samples:c,type:nn}),T=new Ee({name:l.name!==void 0?l.name:"unspecified",uniforms:Cn.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});T.uniforms.tDiffuse.value=y.texture,T.uniforms.color.value=a,T.uniforms.textureMatrix.value=x,this.material=T,this.onBeforeRender=function(A,b,S){if(p.setFromMatrixPosition(i.matrixWorld),u.setFromMatrixPosition(S.matrixWorld),m.extractRotation(i.matrixWorld),h.set(0,0,1),h.applyMatrix4(m),f.subVectors(p,u),f.dot(h)>0)return;f.reflect(h).negate(),f.add(p),m.extractRotation(S.matrixWorld),v.set(0,0,-1),v.applyMatrix4(m),v.add(u),_.subVectors(p,v),_.reflect(h).negate(),_.add(p),C.position.copy(f),C.up.set(0,1,0),C.up.applyMatrix4(m),C.up.reflect(h),C.lookAt(_),C.far=S.far,C.updateMatrixWorld(),C.projectionMatrix.copy(S.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(C.projectionMatrix),x.multiply(C.matrixWorldInverse),x.multiply(i.matrixWorld),d.setFromNormalAndCoplanarPoint(h,p),d.applyMatrix4(C.matrixWorldInverse),g.set(d.normal.x,d.normal.y,d.normal.z,d.constant);const P=C.projectionMatrix;M.x=(Math.sign(g.x)+P.elements[8])/P.elements[0],M.y=(Math.sign(g.y)+P.elements[9])/P.elements[5],M.z=-1,M.w=(1+P.elements[10])/P.elements[14],g.multiplyScalar(2/g.dot(M)),P.elements[2]=g.x,P.elements[6]=g.y,P.elements[10]=g.z+1-o,P.elements[14]=g.w,i.visible=!1;const L=A.getRenderTarget(),I=A.xr.enabled,F=A.shadowMap.autoUpdate;A.xr.enabled=!1,A.shadowMap.autoUpdate=!1,A.setRenderTarget(y),A.state.buffers.depth.setMask(!0),A.autoClear===!1&&A.clear(),A.render(b,C),A.xr.enabled=I,A.shadowMap.autoUpdate=F,A.setRenderTarget(L);const X=S.viewport;X!==void 0&&A.state.viewport(X),i.visible=!0},this.getRenderTarget=function(){return y},this.dispose=function(){y.dispose(),i.material.dispose()}}}Xs.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const ug={name:"FlowReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},tFlowMap:{value:null},tNormalMap:{value:null},uTime:{value:0},uFlowSpeed:{value:.42},uFoamIntensity:{value:.55},uWaterTint:{value:new It(1265263)},uFoamColor:{value:new It(14742270)},uDistortion:{value:.042},uFresnelPower:{value:3.2}},vertexShader:`
    uniform mat4 textureMatrix;
    varying vec4 vReflUv;
    varying vec2 vLocalUv;
    varying vec3 vWorldPos;

    #include <common>
    #include <logdepthbuf_pars_vertex>

    void main() {
      vLocalUv = uv;
      vReflUv = textureMatrix * vec4(position, 1.0);
      vec4 worldPosition = modelMatrix * vec4(position, 1.0);
      vWorldPos = worldPosition.xyz;
      gl_Position = projectionMatrix * viewMatrix * worldPosition;

      #include <logdepthbuf_vertex>
    }
  `,fragmentShader:`
    uniform vec3 color;
    uniform sampler2D tDiffuse;
    uniform sampler2D tFlowMap;
    uniform sampler2D tNormalMap;
    uniform float uTime;
    uniform float uFlowSpeed;
    uniform float uFoamIntensity;
    uniform vec3 uWaterTint;
    uniform vec3 uFoamColor;
    uniform float uDistortion;
    uniform float uFresnelPower;

    varying vec4 vReflUv;
    varying vec2 vLocalUv;
    varying vec3 vWorldPos;

    #include <logdepthbuf_pars_fragment>

    float hash21(vec2 p) {
      p = fract(p * vec2(123.34, 456.21));
      p += dot(p, p + 45.32);
      return fract(p.x * p.y);
    }

    float valueNoise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float a = hash21(i);
      float b = hash21(i + vec2(1.0, 0.0));
      float c = hash21(i + vec2(0.0, 1.0));
      float d = hash21(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }

    void main() {
      #include <logdepthbuf_fragment>

      vec4 flowSample = texture2D(tFlowMap, vLocalUv);
      vec2 flowVec = (flowSample.rg * 2.0 - 1.0);
      float turbulence = flowSample.b;

      // Dual-phase triangle-wave UV advection for seamless continuous current ripples
      float cycle = uTime * uFlowSpeed;
      float phase0 = fract(cycle);
      float phase1 = fract(cycle + 0.5);
      float blend = abs(0.5 - phase0) * 2.0;

      vec2 baseUv = vLocalUv * 5.5;
      vec2 uv0 = baseUv - flowVec * phase0 * 1.45;
      vec2 uv1 = baseUv - flowVec * phase1 * 1.45;

      vec3 n0 = texture2D(tNormalMap, uv0).xyz * 2.0 - 1.0;
      vec3 n1 = texture2D(tNormalMap, uv1).xyz * 2.0 - 1.0;
      vec3 waveN = normalize(mix(n0, n1, blend));

      // Projective planar reflection lookup perturbed by advected ripples
      vec4 projUv = vReflUv;
      projUv.xy += waveN.xy * uDistortion * projUv.w;
      vec3 reflColor = texture2DProj(tDiffuse, projUv).rgb * color;

      // View-dependent Schlick Fresnel between deep cooling water and planar reflection
      vec3 viewDir = normalize(cameraPosition - vWorldPos);
      vec3 surfaceN = normalize(vec3(waveN.x * 0.25, 1.0, waveN.y * 0.25));
      float ndotv = clamp(dot(surfaceN, viewDir), 0.0, 1.0);
      float fresnel = clamp(0.14 + 0.86 * pow(1.0 - ndotv, uFresnelPower), 0.14, 0.96);

      // Advected cellular foam streaks following the flow current
      float foamN0 = valueNoise(vLocalUv * 18.0 - flowVec * phase0 * 3.8);
      float foamN1 = valueNoise(vLocalUv * 18.0 - flowVec * phase1 * 3.8);
      float foamStream = mix(foamN0, foamN1, blend);

      float radialDist = length(vLocalUv - vec2(0.5)) * 2.0;
      float sprayRingMask = smoothstep(0.62, 0.38, radialDist) * smoothstep(0.14, 0.42, radialDist);
      float foamCrest = smoothstep(0.62, 0.86, foamStream + turbulence * 0.28 + sprayRingMask * 0.24);
      float foamMask = clamp(foamCrest * uFoamIntensity, 0.0, 0.85);

      // Subtle sun specular glint on ripple crests
      vec3 sunDir = normalize(vec3(0.52, 0.72, 0.46));
      vec3 halfVec = normalize(sunDir + viewDir);
      float spec = pow(max(dot(surfaceN, halfVec), 0.0), 48.0) * 0.32;

      vec3 waterBase = mix(uWaterTint, reflColor, fresnel) + vec3(spec);
      vec3 finalColor = mix(waterBase, uFoamColor, foamMask);

      gl_FragColor = vec4(finalColor, 1.0);
    }
  `},Bs=class Bs extends Xs{constructor(t,e={}){const i=e.isSoftware!==void 0?e.isSoftware:Bs.isSoftwareMode,a=e.textureWidth||(i?128:512),s=e.textureHeight||(i?128:512),r=e.multisample!==void 0?e.multisample:i?0:2;super(t,{color:e.color!==void 0?e.color:14085370,textureWidth:a,textureHeight:s,clipBias:e.clipBias!==void 0?e.clipBias:.003,multisample:r,shader:ug}),this.isFlowReflector=!0,this._updateInterval=e.updateInterval!==void 0?e.updateInterval:i?60:1,this._frameCounter=0;const o=this.onBeforeRender;this.onBeforeRender=(l,c,d,...h)=>{this._updateInterval>1&&(this._frameCounter++,this._frameCounter>1&&this._frameCounter%this._updateInterval!==0)||o.call(this,l,c,d,...h)},this.userData.renderTech=["planar-reflection","flow-map"],this.userData.skipHighlight=!0,this.userData.noShadow=!0,this.userData.noAO=!0,this.material.uniforms.tFlowMap.value=e.flowMap||null,this.material.uniforms.tNormalMap.value=e.normalMap||null,this.material.uniforms.uFlowSpeed.value=e.flowSpeed!==void 0?e.flowSpeed:.42,this.material.uniforms.uFoamIntensity.value=e.foamIntensity!==void 0?e.foamIntensity:.55,e.waterTint&&this.material.uniforms.uWaterTint.value.set(e.waterTint)}update(t,e=null,i=null){!this.material||!this.material.uniforms||(this.material.uniforms.uTime.value+=t,e!==null&&(this.material.uniforms.uFlowSpeed.value=e),i!==null&&(this.material.uniforms.uFoamIntensity.value=i))}};qo(Bs,"isSoftwareMode",!1);let Os=Bs;const Pa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class bi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const pg=new zo(-1,1,1,-1,0,1);class fg extends be{constructor(){super(),this.setAttribute("position",new Jt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Jt([0,2,0,0,2,0],2))}}const mg=new fg;class qs{constructor(t){this._mesh=new j(mg,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,pg)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class dd extends bi{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof Ee?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=Cn.clone(t.uniforms),this.material=new Ee({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new qs(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class uc extends bi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const a=t.getContext(),s=t.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),s.buffers.stencil.setFunc(a.ALWAYS,r,4294967295),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(a.EQUAL,1,4294967295),s.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),s.buffers.stencil.setLocked(!0)}}class gg extends bi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class vg{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new W);this._width=i.width,this._height=i.height,e=new Je(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:nn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new dd(Pa),this.copyPass.material.blending=Ue,this.clock=new cd}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let a=0,s=this.passes.length;a<s;a++){const r=this.passes[a];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),r.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}uc!==void 0&&(r instanceof uc?i=!0:r instanceof gg&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new W);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(i,a),this.renderTarget2.setSize(i,a);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,a)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class xg extends bi{constructor(t,e,i=null,a=null,s=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=a,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new It}render(t,e,i){const a=t.autoClear;t.autoClear=!1;let s,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(s=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=a}}class _g{constructor(t=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let e=0;e<256;e++)this.p[e]=Math.floor(t.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(t,e,i){return t[0]*e+t[1]*i}dot3(t,e,i,a){return t[0]*e+t[1]*i+t[2]*a}dot4(t,e,i,a,s){return t[0]*e+t[1]*i+t[2]*a+t[3]*s}noise(t,e){let i,a,s;const r=.5*(Math.sqrt(3)-1),o=(t+e)*r,l=Math.floor(t+o),c=Math.floor(e+o),d=(3-Math.sqrt(3))/6,h=(l+c)*d,p=l-h,u=c-h,m=t-p,v=e-u;let g,f;m>v?(g=1,f=0):(g=0,f=1);const _=m-g+d,M=v-f+d,x=m-1+2*d,C=v-1+2*d,y=l&255,T=c&255,A=this.perm[y+this.perm[T]]%12,b=this.perm[y+g+this.perm[T+f]]%12,S=this.perm[y+1+this.perm[T+1]]%12;let P=.5-m*m-v*v;P<0?i=0:(P*=P,i=P*P*this.dot(this.grad3[A],m,v));let L=.5-_*_-M*M;L<0?a=0:(L*=L,a=L*L*this.dot(this.grad3[b],_,M));let I=.5-x*x-C*C;return I<0?s=0:(I*=I,s=I*I*this.dot(this.grad3[S],x,C)),70*(i+a+s)}noise3d(t,e,i){let a,s,r,o;const c=(t+e+i)*.3333333333333333,d=Math.floor(t+c),h=Math.floor(e+c),p=Math.floor(i+c),u=1/6,m=(d+h+p)*u,v=d-m,g=h-m,f=p-m,_=t-v,M=e-g,x=i-f;let C,y,T,A,b,S;_>=M?M>=x?(C=1,y=0,T=0,A=1,b=1,S=0):_>=x?(C=1,y=0,T=0,A=1,b=0,S=1):(C=0,y=0,T=1,A=1,b=0,S=1):M<x?(C=0,y=0,T=1,A=0,b=1,S=1):_<x?(C=0,y=1,T=0,A=0,b=1,S=1):(C=0,y=1,T=0,A=1,b=1,S=0);const P=_-C+u,L=M-y+u,I=x-T+u,F=_-A+2*u,X=M-b+2*u,z=x-S+2*u,K=_-1+3*u,G=M-1+3*u,nt=x-1+3*u,st=d&255,V=h&255,rt=p&255,ut=this.perm[st+this.perm[V+this.perm[rt]]]%12,B=this.perm[st+C+this.perm[V+y+this.perm[rt+T]]]%12,et=this.perm[st+A+this.perm[V+b+this.perm[rt+S]]]%12,dt=this.perm[st+1+this.perm[V+1+this.perm[rt+1]]]%12;let tt=.6-_*_-M*M-x*x;tt<0?a=0:(tt*=tt,a=tt*tt*this.dot3(this.grad3[ut],_,M,x));let gt=.6-P*P-L*L-I*I;gt<0?s=0:(gt*=gt,s=gt*gt*this.dot3(this.grad3[B],P,L,I));let Mt=.6-F*F-X*X-z*z;Mt<0?r=0:(Mt*=Mt,r=Mt*Mt*this.dot3(this.grad3[et],F,X,z));let Et=.6-K*K-G*G-nt*nt;return Et<0?o=0:(Et*=Et,o=Et*Et*this.dot3(this.grad3[dt],K,G,nt)),32*(a+s+r+o)}noise4d(t,e,i,a){const s=this.grad4,r=this.simplex,o=this.perm,l=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20;let d,h,p,u,m;const v=(t+e+i+a)*l,g=Math.floor(t+v),f=Math.floor(e+v),_=Math.floor(i+v),M=Math.floor(a+v),x=(g+f+_+M)*c,C=g-x,y=f-x,T=_-x,A=M-x,b=t-C,S=e-y,P=i-T,L=a-A,I=b>S?32:0,F=b>P?16:0,X=S>P?8:0,z=b>L?4:0,K=S>L?2:0,G=P>L?1:0,nt=I+F+X+z+K+G,st=r[nt][0]>=3?1:0,V=r[nt][1]>=3?1:0,rt=r[nt][2]>=3?1:0,ut=r[nt][3]>=3?1:0,B=r[nt][0]>=2?1:0,et=r[nt][1]>=2?1:0,dt=r[nt][2]>=2?1:0,tt=r[nt][3]>=2?1:0,gt=r[nt][0]>=1?1:0,Mt=r[nt][1]>=1?1:0,Et=r[nt][2]>=1?1:0,kt=r[nt][3]>=1?1:0,Wt=b-st+c,Gt=S-V+c,U=P-rt+c,de=L-ut+c,Kt=b-B+2*c,Zt=S-et+2*c,Nt=P-dt+2*c,he=L-tt+2*c,Ft=b-gt+3*c,D=S-Mt+3*c,w=P-Et+3*c,H=L-kt+3*c,it=b-1+4*c,ot=S-1+4*c,Q=P-1+4*c,Ct=L-1+4*c,ft=g&255,mt=f&255,$t=_&255,ct=M&255,bt=o[ft+o[mt+o[$t+o[ct]]]]%32,Ut=o[ft+st+o[mt+V+o[$t+rt+o[ct+ut]]]]%32,Bt=o[ft+B+o[mt+et+o[$t+dt+o[ct+tt]]]]%32,Tt=o[ft+gt+o[mt+Mt+o[$t+Et+o[ct+kt]]]]%32,te=o[ft+1+o[mt+1+o[$t+1+o[ct+1]]]]%32;let Ot=.6-b*b-S*S-P*P-L*L;Ot<0?d=0:(Ot*=Ot,d=Ot*Ot*this.dot4(s[bt],b,S,P,L));let se=.6-Wt*Wt-Gt*Gt-U*U-de*de;se<0?h=0:(se*=se,h=se*se*this.dot4(s[Ut],Wt,Gt,U,de));let N=.6-Kt*Kt-Zt*Zt-Nt*Nt-he*he;N<0?p=0:(N*=N,p=N*N*this.dot4(s[Bt],Kt,Zt,Nt,he));let pt=.6-Ft*Ft-D*D-w*w-H*H;pt<0?u=0:(pt*=pt,u=pt*pt*this.dot4(s[Tt],Ft,D,w,H));let Z=.6-it*it-ot*ot-Q*Q-Ct*Ct;return Z<0?m=0:(Z*=Z,m=Z*Z*this.dot4(s[te],it,ot,Q,Ct)),27*(d+h+p+u+m)}}const xs={defines:{PERSPECTIVE_CAMERA:1,KERNEL_SIZE:32},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},kernel:{value:null},cameraNear:{value:null},cameraFar:{value:null},resolution:{value:new W},cameraProjectionMatrix:{value:new ae},cameraInverseProjectionMatrix:{value:new ae},kernelRadius:{value:8},minDistance:{value:.005},maxDistance:{value:.05}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;

		uniform vec3 kernel[ KERNEL_SIZE ];

		uniform vec2 resolution;

		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraInverseProjectionMatrix;

		uniform float kernelRadius;
		uniform float minDistance; // avoid artifacts caused by neighbour fragments with minimal depth difference
		uniform float maxDistance; // avoid the influence of fragments which are too far away

		varying vec2 vUv;

		#include <packing>

		float getDepth( const in vec2 screenPosition ) {

			return texture2D( tDepth, screenPosition ).x;

		}

		float getLinearDepth( const in vec2 screenPosition ) {

			#if PERSPECTIVE_CAMERA == 1

				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );

			#else

				return texture2D( tDepth, screenPosition ).x;

			#endif

		}

		float getViewZ( const in float depth ) {

			#if PERSPECTIVE_CAMERA == 1

				return perspectiveDepthToViewZ( depth, cameraNear, cameraFar );

			#else

				return orthographicDepthToViewZ( depth, cameraNear, cameraFar );

			#endif

		}

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth, const in float viewZ ) {

			float clipW = cameraProjectionMatrix[2][3] * viewZ + cameraProjectionMatrix[3][3];

			vec4 clipPosition = vec4( ( vec3( screenPosition, depth ) - 0.5 ) * 2.0, 1.0 );

			clipPosition *= clipW; // unprojection.

			return ( cameraInverseProjectionMatrix * clipPosition ).xyz;

		}

		vec3 getViewNormal( const in vec2 screenPosition ) {

			return unpackRGBToNormal( texture2D( tNormal, screenPosition ).xyz );

		}

		void main() {

			float depth = getDepth( vUv );

			if ( depth == 1.0 ) {

				gl_FragColor = vec4( 1.0 ); // don't influence background
				
			} else {

				float viewZ = getViewZ( depth );

				vec3 viewPosition = getViewPosition( vUv, depth, viewZ );
				vec3 viewNormal = getViewNormal( vUv );

				vec2 noiseScale = vec2( resolution.x / 4.0, resolution.y / 4.0 );
				vec3 random = vec3( texture2D( tNoise, vUv * noiseScale ).r );

				// compute matrix used to reorient a kernel vector

				vec3 tangent = normalize( random - viewNormal * dot( random, viewNormal ) );
				vec3 bitangent = cross( viewNormal, tangent );
				mat3 kernelMatrix = mat3( tangent, bitangent, viewNormal );

				float occlusion = 0.0;

				for ( int i = 0; i < KERNEL_SIZE; i ++ ) {

					vec3 sampleVector = kernelMatrix * kernel[ i ]; // reorient sample vector in view space
					vec3 samplePoint = viewPosition + ( sampleVector * kernelRadius ); // calculate sample point

					vec4 samplePointNDC = cameraProjectionMatrix * vec4( samplePoint, 1.0 ); // project point and calculate NDC
					samplePointNDC /= samplePointNDC.w;

					vec2 samplePointUv = samplePointNDC.xy * 0.5 + 0.5; // compute uv coordinates

					float realDepth = getLinearDepth( samplePointUv ); // get linear depth from depth texture
					float sampleDepth = viewZToOrthographicDepth( samplePoint.z, cameraNear, cameraFar ); // compute linear depth of the sample view Z value
					float delta = sampleDepth - realDepth;

					if ( delta > minDistance && delta < maxDistance ) { // if fragment is before sample point, increase occlusion

						occlusion += 1.0;

					}

				}

				occlusion = clamp( occlusion / float( KERNEL_SIZE ), 0.0, 1.0 );

				gl_FragColor = vec4( vec3( 1.0 - occlusion ), 1.0 );

			}

		}`},_s={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`uniform sampler2D tDepth;

		uniform float cameraNear;
		uniform float cameraFar;

		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {

			#if PERSPECTIVE_CAMERA == 1

				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );

			#else

				return texture2D( tDepth, screenPosition ).x;

			#endif

		}

		void main() {

			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Ms={uniforms:{tDiffuse:{value:null},resolution:{value:new W}},vertexShader:`varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`uniform sampler2D tDiffuse;

		uniform vec2 resolution;

		varying vec2 vUv;

		void main() {

			vec2 texelSize = ( 1.0 / resolution );
			float result = 0.0;

			for ( int i = - 2; i <= 2; i ++ ) {

				for ( int j = - 2; j <= 2; j ++ ) {

					vec2 offset = ( vec2( float( i ), float( j ) ) ) * texelSize;
					result += texture2D( tDiffuse, vUv + offset ).r;

				}

			}

			gl_FragColor = vec4( vec3( result / ( 5.0 * 5.0 ) ), 1.0 );

		}`};class Un extends bi{constructor(t,e,i,a,s=32){super(),this.width=i!==void 0?i:512,this.height=a!==void 0?a:512,this.clear=!0,this.needsSwap=!1,this.camera=e,this.scene=t,this.kernelRadius=8,this.kernel=[],this.noiseTexture=null,this.output=0,this.minDistance=.005,this.maxDistance=.1,this._visibilityCache=new Map,this.generateSampleKernel(s),this.generateRandomKernelRotations();const r=new Go;r.format=yi,r.type=Mi,this.normalRenderTarget=new Je(this.width,this.height,{minFilter:je,magFilter:je,type:nn,depthTexture:r}),this.ssaoRenderTarget=new Je(this.width,this.height,{type:nn}),this.blurRenderTarget=this.ssaoRenderTarget.clone(),this.ssaoMaterial=new Ee({defines:Object.assign({},xs.defines),uniforms:Cn.clone(xs.uniforms),vertexShader:xs.vertexShader,fragmentShader:xs.fragmentShader,blending:Ue}),this.ssaoMaterial.defines.KERNEL_SIZE=s,this.ssaoMaterial.uniforms.tNormal.value=this.normalRenderTarget.texture,this.ssaoMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.ssaoMaterial.uniforms.tNoise.value=this.noiseTexture,this.ssaoMaterial.uniforms.kernel.value=this.kernel,this.ssaoMaterial.uniforms.cameraNear.value=this.camera.near,this.ssaoMaterial.uniforms.cameraFar.value=this.camera.far,this.ssaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.normalMaterial=new Ps,this.normalMaterial.blending=Ue,this.blurMaterial=new Ee({defines:Object.assign({},Ms.defines),uniforms:Cn.clone(Ms.uniforms),vertexShader:Ms.vertexShader,fragmentShader:Ms.fragmentShader}),this.blurMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.blurMaterial.uniforms.resolution.value.set(this.width,this.height),this.depthRenderMaterial=new Ee({defines:Object.assign({},_s.defines),uniforms:Cn.clone(_s.uniforms),vertexShader:_s.vertexShader,fragmentShader:_s.fragmentShader,blending:Ue}),this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture,this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Ee({uniforms:Cn.clone(Pa.uniforms),vertexShader:Pa.vertexShader,fragmentShader:Pa.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:bc,blendDst:Nr,blendEquation:Nn,blendSrcAlpha:wc,blendDstAlpha:Nr,blendEquationAlpha:Nn}),this.fsQuad=new qs(null),this.originalClearColor=new It}dispose(){this.normalRenderTarget.dispose(),this.ssaoRenderTarget.dispose(),this.blurRenderTarget.dispose(),this.normalMaterial.dispose(),this.blurMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}render(t,e,i){switch(this.overrideVisibility(),this.renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility(),this.ssaoMaterial.uniforms.kernelRadius.value=this.kernelRadius,this.ssaoMaterial.uniforms.minDistance.value=this.minDistance,this.ssaoMaterial.uniforms.maxDistance.value=this.maxDistance,this.renderPass(t,this.ssaoMaterial,this.ssaoRenderTarget),this.renderPass(t,this.blurMaterial,this.blurRenderTarget),this.output){case Un.OUTPUT.SSAO:this.copyMaterial.uniforms.tDiffuse.value=this.ssaoRenderTarget.texture,this.copyMaterial.blending=Ue,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:i);break;case Un.OUTPUT.Blur:this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=Ue,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:i);break;case Un.OUTPUT.Depth:this.renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:i);break;case Un.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=Ue,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:i);break;case Un.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=this.blurRenderTarget.texture,this.copyMaterial.blending=Sc,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:i);break;default:console.warn("THREE.SSAOPass: Unknown output type.")}}renderPass(t,e,i,a,s){t.getClearColor(this.originalClearColor);const r=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,a!=null&&(t.setClearColor(a),t.setClearAlpha(s||0),t.clear()),this.fsQuad.material=e,this.fsQuad.render(t),t.autoClear=o,t.setClearColor(this.originalClearColor),t.setClearAlpha(r)}renderOverride(t,e,i,a,s){t.getClearColor(this.originalClearColor);const r=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,a=e.clearColor||a,s=e.clearAlpha||s,a!=null&&(t.setClearColor(a),t.setClearAlpha(s||0),t.clear()),this.scene.overrideMaterial=e,t.render(this.scene,this.camera),this.scene.overrideMaterial=null,t.autoClear=o,t.setClearColor(this.originalClearColor),t.setClearAlpha(r)}setSize(t,e){this.width=t,this.height=e,this.ssaoRenderTarget.setSize(t,e),this.normalRenderTarget.setSize(t,e),this.blurRenderTarget.setSize(t,e),this.ssaoMaterial.uniforms.resolution.value.set(t,e),this.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(this.camera.projectionMatrixInverse),this.blurMaterial.uniforms.resolution.value.set(t,e)}generateSampleKernel(t){const e=this.kernel;for(let i=0;i<t;i++){const a=new R;a.x=Math.random()*2-1,a.y=Math.random()*2-1,a.z=Math.random(),a.normalize();let s=i/t;s=oh.lerp(.1,1,s*s),a.multiplyScalar(s),e.push(a)}}generateRandomKernelRotations(){const i=new _g,a=16,s=new Float32Array(a);for(let r=0;r<a;r++){const o=Math.random()*2-1,l=Math.random()*2-1,c=0;s[r]=i.noise3d(o,l,c)}this.noiseTexture=new ad(s,4,4,Gs,Mn),this.noiseTexture.wrapS=ta,this.noiseTexture.wrapT=ta,this.noiseTexture.needsUpdate=!0}overrideVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(i){e.set(i,i.visible),(i.isPoints||i.isLine)&&(i.visible=!1)})}restoreVisibility(){const t=this.scene,e=this._visibilityCache;t.traverse(function(i){const a=e.get(i);i.visible=a}),e.clear()}}Un.OUTPUT={Default:0,SSAO:1,Blur:2,Depth:3,Normal:4};const Mg={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new It(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class na extends bi{constructor(t,e,i,a){super(),this.strength=e!==void 0?e:1,this.radius=i,this.threshold=a,this.resolution=t!==void 0?new W(t.x,t.y):new W(256,256),this.clearColor=new It(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Je(s,r,{type:nn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const p=new Je(s,r,{type:nn});p.texture.name="UnrealBloomPass.h"+h,p.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(p);const u=new Je(s,r,{type:nn});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),s=Math.round(s/2),r=Math.round(r/2)}const o=Mg;this.highPassUniforms=Cn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ee({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new W(1/s,1/r),s=Math.round(s/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const d=Pa;this.copyUniforms=Cn.clone(d.uniforms),this.blendMaterial=new Ee({uniforms:this.copyUniforms,vertexShader:d.vertexShader,fragmentShader:d.fragmentShader,blending:Ra,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new It,this.oldClearAlpha=1,this.basic=new Oo,this.fsQuad=new qs(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),a=Math.round(e/2);this.renderTargetBright.setSize(i,a);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,a),this.renderTargetsVertical[s].setSize(i,a),this.separableBlurMaterials[s].uniforms.invSize.value=new W(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2)}render(t,e,i,a,s){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),s&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=i.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=na.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=na.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),o=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(i),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeperableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new Ee({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new W(.5,.5)},direction:{value:new W(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new Ee({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}na.BlurDirectionX=new W(1,0);na.BlurDirectionY=new W(0,1);const yg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Sg extends bi{constructor(){super();const t=yg;this.uniforms=Cn.clone(t.uniforms),this.material=new W0({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new qs(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},ce.getTransfer(this._outputColorSpace)===_e&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Tc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Cc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Pc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Po?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ac?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Rc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class wg extends Un{constructor(t,e,i,a,s=14,r=.75){const o=Math.max(1,Math.floor(i*r)),l=Math.max(1,Math.floor(a*r));super(t,e,o,l,s),this.ssaoScale=r,this._materialBackup=new Map,this._variantNormalCache=new Map,this.kernelRadius=2.4,this.minDistance=.002,this.maxDistance=.085,this.output=Un.OUTPUT.Default}setSize(t,e){const i=Math.max(1,Math.floor(t*this.ssaoScale)),a=Math.max(1,Math.floor(e*this.ssaoScale));super.setSize(i,a)}_getNormalVariant(t){if(!t)return this.normalMaterial;if(t.displacementMap){const e=`disp:${t.displacementMap.uuid}:${t.displacementScale}:${t.displacementBias}:${t.side}`;let i=this._variantNormalCache.get(e);return i||(i=new Ps({displacementMap:t.displacementMap,displacementScale:t.displacementScale,displacementBias:t.displacementBias,side:t.side,blending:Ue}),this._variantNormalCache.set(e,i)),i}if(t.alphaTest>0&&t.map){const e=`alpha:${t.map.uuid}:${t.alphaTest}:${t.side}`;let i=this._variantNormalCache.get(e);if(!i){i=new Ps({side:t.side,blending:Ue}),i.defines={USE_UV:""};const a=t.map,s=t.alphaTest;i.customProgramCacheKey=()=>`ssao_normal_alpha_${s}`,i.onBeforeCompile=r=>{r.uniforms.uAlphaTex={value:a},r.uniforms.uAlphaCutoff={value:s},r.fragmentShader=r.fragmentShader.replace("#include <uv_pars_fragment>",`#include <uv_pars_fragment>
uniform sampler2D uAlphaTex;
uniform float uAlphaCutoff;`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if (texture2D(uAlphaTex, vUv).a < uAlphaCutoff) discard;`)},this._variantNormalCache.set(e,i)}return i}if(t.side===le){let e=this._variantNormalCache.get("doubleSide");return e||(e=new Ps({side:le,blending:Ue}),this._variantNormalCache.set("doubleSide",e)),e}return this.normalMaterial}overrideVisibility(){const t=this._visibilityCache;this.scene.traverse(e=>{if(t.set(e,e.visible),!e.visible)return;const i=e.userData,a=e.material;(e.isPoints||e.isLine||e.isSprite||e.isReflector||e.isFlowReflector||i&&(i.noAO||i.isVolumetricCone||i.isCoreGlow||i.isFlowGroup)||a&&a.transparent&&a.depthWrite===!1)&&(e.visible=!1)})}renderOverride(t,e,i,a,s){if(this._isSoftware&&(this._overrideFrame=(this._overrideFrame||0)+1,this._overrideFrame>1&&this._overrideFrame%60!==0))return;t.getClearColor(this.originalClearColor);const r=t.getClearAlpha(),o=t.autoClear;t.setRenderTarget(i),t.autoClear=!1,a=e.clearColor||a,s=e.clearAlpha||s,a!=null&&(t.setClearColor(a),t.setClearAlpha(s||0),t.clear()),this._materialBackup.clear(),this.scene.traverse(l=>{if(l.isMesh&&l.visible){const c=l.material;Array.isArray(c)||(this._materialBackup.set(l,c),l.material=this._getNormalVariant(c))}});try{this.scene.overrideMaterial=null,t.render(this.scene,this.camera)}finally{for(const[l,c]of this._materialBackup.entries())l.material=c;this._materialBackup.clear(),t.autoClear=o,t.setClearColor(this.originalClearColor),t.setClearAlpha(r)}}dispose(){super.dispose();for(const t of this._variantNormalCache.values())t.dispose();this._variantNormalCache.clear()}}class bg{constructor(t,e,i,a,s,r={}){this.renderer=t,this.scene=e,this.camera=i,this.width=Math.max(1,a),this.height=Math.max(1,s),this.isSoftware=!!r.isSoftware;const o=t.getPixelRatio(),l=Math.max(1,Math.floor(this.width*o)),c=Math.max(1,Math.floor(this.height*o));this.hdrTarget=new Je(l,c,{type:nn,minFilter:hn,magFilter:hn}),this.hdrTarget.texture.name="PlantHDRComposerRT",this.composer=new vg(t,this.hdrTarget),this.composer.setPixelRatio(o),this.composer.setSize(this.width,this.height),this.lastSceneDrawCalls=0,this.lastSceneTriangles=0,this.renderPass=new xg(e,i);const d=this.renderPass.render.bind(this.renderPass);this.renderPass.render=(v,g,f,_,M)=>{d(v,g,f,_,M),this.lastSceneDrawCalls=v.info.render.calls,this.lastSceneTriangles=v.info.render.triangles},this.composer.addPass(this.renderPass);const h=this.isSoftware?.25:.75,p=this.isSoftware?4:14;this.ssaoPass=new wg(e,i,this.width,this.height,p,h),this.ssaoPass._isSoftware=this.isSoftware,this.ssaoPass._overrideFrame=0,this.composer.addPass(this.ssaoPass),this.volumetricPass=new dd(lg),this.volumetricPass.material.defines.VOLUMETRIC_SAMPLES=this.isSoftware?8:24,this.volumetricPass.material.needsUpdate=!0,this.volumetricPass.uniforms.tDepth.value=this.ssaoPass.normalRenderTarget.depthTexture,this.composer.addPass(this.volumetricPass);const u=this.isSoftware?Math.max(64,Math.floor(this.width*.25)):this.width,m=this.isSoftware?Math.max(64,Math.floor(this.height*.25)):this.height;this.bloomPass=new na(new W(u,m),.55,.45,1.1),this.composer.addPass(this.bloomPass),this.outputPass=new Sg,this.composer.addPass(this.outputPass),this._camForward=new R,this._sunWorld=new R,this._sunProj=new R}setSize(t,e){this.width=Math.max(1,t),this.height=Math.max(1,e);const i=this.renderer.getPixelRatio();this.composer.setPixelRatio(i),this.composer.setSize(this.width,this.height),this.ssaoPass&&(this.ssaoPass.setSize(this.width,this.height),this.volumetricPass.uniforms.tDepth.value=this.ssaoPass.normalRenderTarget.depthTexture),this.bloomPass&&this.bloomPass.setSize(this.width,this.height)}render(t,e){if(this.volumetricPass&&this.volumetricPass.enabled&&e){this.camera.getWorldDirection(this._camForward);const i=this._camForward.dot(e);this.volumetricPass.uniforms.uCamDotSun.value=i,this._sunWorld.copy(this.camera.position).addScaledVector(e,200),this._sunProj.copy(this._sunWorld).project(this.camera),this.volumetricPass.uniforms.uLightScreenPos.value.set(this._sunProj.x*.5+.5,this._sunProj.y*.5+.5),this.volumetricPass.uniforms.tDepth.value=this.ssaoPass.normalRenderTarget.depthTexture}this.composer.render(t)}getAudit(){return{halfFloatHDR:this.hdrTarget.texture.type===nn,ssao:{active:!!(this.ssaoPass&&this.ssaoPass.enabled),kernelRadius:this.ssaoPass?this.ssaoPass.kernelRadius:0,excludesSpritesPointsReflectors:!0},volumetricPass:{active:!!(this.volumetricPass&&this.volumetricPass.enabled),camDotSun:this.volumetricPass?+this.volumetricPass.uniforms.uCamDotSun.value.toFixed(3):0},bloom:{active:!!(this.bloomPass&&this.bloomPass.enabled),threshold:this.bloomPass?this.bloomPass.threshold:0,strength:this.bloomPass?this.bloomPass.strength:0,radius:this.bloomPass?this.bloomPass.radius:0},outputPassActive:!!(this.outputPass&&this.outputPass.enabled)}}dispose(){var t,e,i,a,s;(t=this.ssaoPass)==null||t.dispose(),(e=this.bloomPass)==null||e.dispose(),(i=this.outputPass)==null||i.dispose(),(a=this.hdrTarget)==null||a.dispose(),(s=this.composer)==null||s.dispose()}}const Eg="modulepreload",Tg=function(n,t){return new URL(n,t).href},pc={},vn=function(t,e,i){let a=Promise.resolve();if(e&&e.length>0){let r=function(d){return Promise.all(d.map(h=>Promise.resolve(h).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};const o=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));a=r(e.map(d=>{if(d=Tg(d,i),d in pc)return;pc[d]=!0;const h=d.endsWith(".css"),p=h?'[rel="stylesheet"]':"";if(!!i)for(let v=o.length-1;v>=0;v--){const g=o[v];if(g.href===d&&(!h||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${d}"]${p}`))return;const m=document.createElement("link");if(m.rel=h?"stylesheet":Eg,h||(m.as="script"),m.crossOrigin="",m.href=d,c&&m.setAttribute("nonce",c),document.head.appendChild(m),h)return new Promise((v,g)=>{m.addEventListener("load",v),m.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${d}`)))})}))}function s(r){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=r,window.dispatchEvent(o),!o.defaultPrevented)throw r}return a.then(r=>{for(const o of r||[])o.status==="rejected"&&s(o.reason);return t().catch(s)})};function As(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),a=new Set(Object.keys(n[0].morphAttributes)),s={},r={},o=n[0].morphTargetsRelative,l=new be;let c=0;for(let d=0;d<n.length;++d){const h=n[d];let p=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in h.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;s[u]===void 0&&(s[u]=[]),s[u].push(h.attributes[u]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in h.morphAttributes){if(!a.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;r[u]===void 0&&(r[u]=[]),r[u].push(h.morphAttributes[u])}if(t){let u;if(e)u=h.index.count;else if(h.attributes.position!==void 0)u=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,u,d),c+=u}}if(e){let d=0;const h=[];for(let p=0;p<n.length;++p){const u=n[p].index;for(let m=0;m<u.count;++m)h.push(u.getX(m)+d);d+=n[p].attributes.position.count}l.setIndex(h)}for(const d in s){const h=fc(s[d]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,h)}for(const d in r){const h=r[d][0].length;if(h===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let p=0;p<h;++p){const u=[];for(let v=0;v<r[d].length;++v)u.push(r[d][v][p]);const m=fc(u);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(m)}}return l}function fc(n){let t,e,i,a=-1,s=0;for(let c=0;c<n.length;++c){const d=n[c];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=d.normalized),i!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(a===-1&&(a=d.gpuType),a!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=d.count*e}const r=new t(s),o=new ke(r,e,i);let l=0;for(let c=0;c<n.length;++c){const d=n[c];if(d.isInterleavedBufferAttribute){const h=l/e;for(let p=0,u=d.count;p<u;p++)for(let m=0;m<e;m++){const v=d.getComponent(p,m);o.setComponent(p+h,m,v)}}else r.set(d.array,l);l+=d.count*e}return a!==void 0&&(o.gpuType=a),o}function mc(n){let t=n>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Fe(n){if(!n)return n;const t=n.getAttribute("uv");return t&&!n.getAttribute("uv2")&&n.setAttribute("uv2",t),n}const lt={ensureUV2:Fe,tagComponent(n,t,e=null){return n.userData.componentId=t,e&&(n.userData.basePos=n.position.clone(),n.userData.explodeOffset=new R(e[0],e[1],e[2])),n.traverse(i=>{i.isMesh&&(i.castShadow=!i.userData.noShadow,i.receiveShadow=!0,i.geometry&&Fe(i.geometry),i.userData.componentId||(i.userData.componentId=t))}),n},markCutawayCover(n){return n.userData.isCutawayCover=!0,n},markExplodable(n,t,e,i){return n.userData.basePos=n.position.clone(),n.userData.explodeOffset=new R(t,e,i),n},offsetProfileInward(n,t){const e=n.length,i=[];for(let a=0;a<e;a++){const[s,r]=n[a];if(s<=.001){const m=a===0?r+t:r-t;i.push([0,m]);continue}const o=n[Math.max(0,a-1)],l=n[Math.min(e-1,a+1)];let c=l[0]-o[0],d=l[1]-o[1];const h=Math.hypot(c,d)||1;c/=h,d/=h;const p=Math.max(0,s-d*t),u=r+c*t;i.push([p,u])}return i},createThickCutawayLathe(n,t,e,i,a,s,r,o,l=!0,c=!1){const d=new ie,h=a<Math.PI*2-.001,p=[];for(let x=0;x<n.length;x++)(x===0||Math.hypot(n[x][0]-n[p[p.length-1]][0],n[x][1]-n[p[p.length-1]][1])>1e-4)&&p.push(x);const u=p.map(x=>n[x]),m=p.map(x=>t[x]||n[x]),v=u.map(([x,C])=>new W(x,C)),g=m.slice().reverse().map(([x,C])=>new W(x,C)),f=new j(Fe(new Ke(v,e,i,a)),s);d.add(f);const _=new j(Fe(new Ke(g,e,i,a)),r||s);d.add(_);const M=o||fe.cache.metalCut;if(c){if(u[0][0]>.01){const C=new j(new Ke([new W(m[0][0],m[0][1]),new W(u[0][0],u[0][1])],e,i,a),M);d.add(C)}const x=u.length-1;if(u[x][0]>.01){const C=new j(new Ke([new W(u[x][0],u[x][1]),new W(m[x][0],m[x][1])],e,i,a),M);d.add(C)}}if(h){const x=this._buildCutCaps(u,m,i,i+a,M);if(d.add(x),l){const C=new ie,y=i+a,T=Math.PI*2-a,A=Math.max(12,Math.round(e*(T/a))),b=new j(Fe(new Ke(v,A,y,T)),s),S=new j(Fe(new Ke(g,A,y,T)),r||s),P=this._buildCutCaps(u,m,y,y+T,M);if(C.add(b,S,P),c){u[0][0]>.01&&C.add(new j(new Ke([new W(m[0][0],m[0][1]),new W(u[0][0],u[0][1])],A,y,T),M));const L=u.length-1;u[L][0]>.01&&C.add(new j(new Ke([new W(u[L][0],u[L][1]),new W(m[L][0],m[L][1])],A,y,T),M))}lt.markCutawayCover(C),d.add(C)}}return d},createHelixCoil(n,t,e,i,a,s=64){const r=[],o=Math.max(24,e*16);for(let c=0;c<=o;c++){const d=c/o,h=d*e*Math.PI*2;r.push(new R(Math.cos(h)*n,(d-.5)*t,Math.sin(h)*n))}const l=new bo(r);return new j(new ks(l,s,i,10,!1),a)},createCurvedVaneGeometry(n,t,e,i,a=.14){const o=[],l=[],c=[];for(let h=0;h<=8;h++){const p=h/8,u=n+(t-n)*p,m=p*i,v=e*(1-.35*p),g=Math.cos(m)*u,f=Math.sin(m)*u,_=-Math.sin(m),M=Math.cos(m),x=a*(1-.3*p)*.5,C=v*.5;for(let y=0;y<8;y++){const T=y/8*Math.PI*2,A=Math.cos(T)*x,b=Math.sin(T)*C;o.push(g+_*A,b,f+M*A),l.push(y/8,p)}}for(let h=0;h<8;h++)for(let p=0;p<8;p++){const u=(p+1)%8,m=h*8+p,v=h*8+u,g=(h+1)*8+u,f=(h+1)*8+p;c.push(m,v,g,m,g,f)}const d=new be;return d.setAttribute("position",new Jt(o,3)),d.setAttribute("uv",new Jt(l,2)),d.setIndex(c),d.computeVertexNormals(),d},_buildCutCaps(n,t,e,i,a){const s=[],r=[],o=[],l=[];let c=0;const d=(p,u)=>{const m=Math.sin(p),v=Math.cos(p),g=u?1:-1,f=g*v,_=-g*m;for(let M=0;M<n.length-1;M++){const[x,C]=n[M],[y,T]=t[M],[A,b]=n[M+1],[S,P]=t[M+1],L=[[x*m,C,x*v,x*.4,C*.4],[y*m,T,y*v,y*.4,T*.4],[S*m,P,S*v,S*.4,P*.4],[A*m,b,A*v,A*.4,b*.4]];for(const I of L)s.push(I[0],I[1],I[2]),r.push(f,0,_),o.push(I[3],I[4]);u?l.push(c,c+2,c+1,c,c+3,c+2):l.push(c,c+1,c+2,c,c+2,c+3),c+=4}};d(e,!1),d(i,!0);const h=new be;return h.setAttribute("position",new Jt(s,3)),h.setAttribute("normal",new Jt(r,3)),h.setAttribute("uv",new Jt(o,2)),h.setIndex(l),new j(h,a)},makeDomePts(n,t,e,i=12,a=!0){const s=[];for(let r=0;r<=i;r++){const o=r/i,l=a?o*(Math.PI/2):(1-o)*(Math.PI/2),c=n*Math.cos(l),d=t+(a?1:-1)*e*Math.sin(l);s.push([c,d])}return s},createPipe(n,t,e,i=32,a={}){i=Math.min(i,36);const s=[];for(const d of n){const h=new R(d[0],d[1],d[2]);(s.length===0||h.distanceTo(s[s.length-1])>1e-4)&&s.push(h)}s.length===2&&s.splice(1,0,s[0].clone().lerp(s[1],.5));const r=new bo(s,!1,"catmullrom",.16),o=a.radialSegs||14,l=new ks(r,i,t,o,!1),c=new j(l,e);if(c.castShadow=!0,c.receiveShadow=!0,a.addFlanges||a.addBands){const d=new ie;d.add(c);const h=new R(0,1,0);if(a.addFlanges){const p=Array.isArray(a.addFlanges)?a.addFlanges:[.02,.98];for(const u of p){const m=r.getPointAt(u),v=r.getTangentAt(u).normalize(),g=lt.createFlange(t*1.42,t*.95,t*.42,10,fe.cache.steelLight,fe.cache.steelDark);g.position.copy(m),g.quaternion.setFromUnitVectors(h,v),d.add(g)}}if(a.addBands){const p=new Vt(t*1.09,t*1.09,t*.32,18),u=a.bandCount||4;for(let m=1;m<=u;m++){const v=m/(u+1),g=r.getPointAt(v),f=r.getTangentAt(v).normalize(),_=new j(p,fe.cache.steelDark);_.position.copy(g),_.quaternion.setFromUnitVectors(h,f),d.add(_)}}return{mesh:d,pipeMesh:c,curve:r}}return{mesh:c,curve:r}},createFlowStream(n,t){const{count:e=10,color:i=16733474,radius:a=.24,speed:s=.22,circuit:r="primary"}=t,o=new ie;o.userData.isFlowGroup=!0;const l=[new W(.001,-a*1.35),new W(a*.58,-a*.95),new W(a*.92,-a*.25),new W(a*.85,a*.35),new W(a*.42,a*1.05),new W(.001,a*1.65)],c=new Ke(l,10);c.rotateX(Math.PI/2);const d=new ne({color:i,emissive:i,emissiveIntensity:.65,roughness:.2,metalness:.15}),h=[];for(let p=0;p<e;p++){const u=new j(c,d);u.userData.noShadow=!0,o.add(u),h.push({mesh:u,offset:p/e})}return{group:o,curve:n,particles:h,speed:s,circuit:r,phase:0}},createFlange(n,t,e,i,a,s){const r=new ie,o=Math.max(.05,Math.min(t,n*.82)),l=e*.5,c=o+(n-o)*.35,d=[new W(o,-l*1.35),new W(c,-l*1.35),new W(c+(n-c)*.25,-l),new W(n,-l),new W(n,l),new W(c,l),new W(c,l*1.15),new W(o,l*1.15),new W(o,-l*1.35)],h=new j(new Ke(d,24),a||fe.cache.steelLight);if(r.add(h),i>0){const p=(c+n)*.52,u=Math.min((n-o)*.22,Math.PI*2*p/(i*3.1)),m=new Vt(u*.68,u*.68,e*1.85,6),v=new Vt(u*1.15,u*1.15,e*.55,6),g=s||fe.cache.steelDark,f=new ti(m,g,i),_=new ti(v,fe.cache.chrome,i),M=new Se;for(let x=0;x<i;x++){const C=x/i*Math.PI*2,y=Math.cos(C)*p,T=Math.sin(C)*p;M.position.set(y,0,T),M.rotation.set(0,C,0),M.updateMatrix(),f.setMatrixAt(x,M.matrix),M.position.set(y,l+e*.24,T),M.updateMatrix(),_.setMatrixAt(x,M.matrix)}r.add(f,_)}return r},createManway(n,t,e,i){const a=new ie,s=new j(new Vt(n*.78,n*.85,t,24),e||fe.cache.steelForged);s.position.y=t*.5,a.add(s);const r=lt.createFlange(n,n*.65,n*.24,12,fe.cache.steelLight,i);r.position.y=t,a.add(r);const o=new j(new En(n*.82,24,10,0,Math.PI*2,0,Math.PI*.42),fe.cache.steelLight);return o.scale.set(1,.45,1),o.position.y=t+n*.04,a.add(o),a},createValve(n=1,t=null,e=null){const i=new ie,a=fe.cache,s=t||a.steelForged,r=e||a.hazardRed,o=new j(new En(.42,16,12),s),l=new j(new Vt(.28,.28,1.2,16),s);l.rotation.z=Math.PI/2;const c=lt.createFlange(.44,.26,.12,6,a.steelLight,a.steelDark);c.rotation.z=Math.PI/2,c.position.x=-.58;const d=c.clone();d.position.x=.58;const h=new j(new Vt(.22,.28,.65,16),s);h.position.y=.52;const p=new j(new Vt(.06,.06,.72,12),a.chrome);p.position.y=1.05;const u=new j(new Tn(.42,.055,10,24),r);u.rotation.x=Math.PI/2,u.position.y=1.38;for(let m=0;m<3;m++){const v=new j(new Vt(.028,.028,.82,8),r);v.rotation.z=Math.PI/2,v.rotation.y=m/3*Math.PI,v.position.y=1.38,i.add(v)}return i.add(o,l,c,d,h,p,u),i.scale.setScalar(n),i},createTwistedBladeGeometry(n,t,e,i){const r=[],o=[],l=[];for(let h=0;h<=7;h++){const p=h/7,u=(p-.5)*n,m=t*(1-p)+e*p,v=m*(.2*(1-p*.45)),g=-.35+p*i,f=Math.cos(g),_=Math.sin(g);for(let M=0;M<10;M++){const x=M/10,C=x*Math.PI*2,y=Math.cos(C)*(m*.5),T=.12*m*(1-Math.cos(C)*Math.cos(C)),A=Math.sin(C)*(v*.5)+T,b=y*f-A*_,S=y*_+A*f;r.push(b,u,S),o.push(x,p)}}for(let h=0;h<7;h++)for(let p=0;p<10;p++){const u=(p+1)%10,m=h*10+p,v=h*10+u,g=(h+1)*10+u,f=(h+1)*10+p;l.push(m,v,g,m,g,f)}const c=70;for(let h=1;h<9;h++)l.push(c,c+h,c+h+1);const d=new be;return d.setAttribute("position",new Jt(r,3)),d.setAttribute("uv",new Jt(o,2)),d.setIndex(l),d.computeVertexNormals(),d},createBladedDisk(n,t,e,i,a,s,r=!0){const o=new ie,l=n*.72,c=n,d=i*.5,h=[new W(.08,-d*1.15),new W(l,-d*1.15),new W(l+(c-l)*.25,-d*.65),new W(c*.92,-d*.65),new W(c,-d),new W(c,d),new W(c*.92,d*.65),new W(l+(c-l)*.25,d*.65),new W(l,d*1.15),new W(.08,d*1.15)],p=new j(new Ke(h,36),a);p.rotation.z=Math.PI/2,o.add(p);const u=Math.max(i*.78,t*.24),m=u*.64,v=t>1.1?.78:.42,g=lt.createTwistedBladeGeometry(t,u,m,v),f=new ti(g,s,e),_=new Se;for(let M=0;M<e;M++){const x=M/e*Math.PI*2,C=n+t*.48;_.position.set(0,Math.cos(x)*C,Math.sin(x)*C),_.rotation.set(x,0,0),_.updateMatrix(),f.setMatrixAt(M,_.matrix)}if(o.add(f),r){const M=n+t*.98,x=new j(new Vt(M,M,i*.52,40,1,!0),s);x.rotation.z=Math.PI/2,o.add(x)}return o},buildCompactRPV(n=1){const t=new ie,e=fe.cache,i=[...lt.makeDomePts(1.45,1.45,1.15,10,!1),[1.45,4.75]],a=lt.offsetProfileInward(i,.2),s=lt.createThickCutawayLathe(i,a,36,Math.PI*.25,Math.PI*1.5,e.steelForged,e.steelLight,e.metalCut,!0);t.add(s);const r=lt.createFlange(1.72,1.24,.36,20,e.steelLight,e.steelDark);r.position.y=4.9,t.add(r);const o=new j(new Ke(lt.makeDomePts(1.45,5.05,1.15,12,!0).map(([g,f])=>new W(g,f)),36),e.steelForged);t.add(o);const l=new Vt(.075,.085,1.45,12),c=new ti(l,e.steelDark,9),d=new Se;let h=0;for(let g=-1;g<=1;g++)for(let f=-1;f<=1;f++)d.position.set(g*.4,6.45-(g*g+f*f)*.08,f*.4),d.updateMatrix(),c.setMatrixAt(h++,d.matrix);t.add(c);const p=new j(new Vt(1.02,1.02,2.7,28,1,!0,Math.PI*.32,Math.PI*1.45),e.steelLight);p.position.y=2.35,t.add(p);const u=fe.createCherenkovMaterial(),m=new j(new Vt(.9,.9,2.15,24),u);m.position.y=2.15,m.userData.isCoreGlow=!0,m.userData.skipHighlight=!0,m.userData.noShadow=!0,t.add(m);const v=new ie;v.position.y=3.5,v.userData.isControlRodGroup=!0,v.userData.rodMinY=2.25,v.userData.rodMaxY=4.15;for(let g=0;g<5;g++){const f=g/5*Math.PI*2,_=new j(new Vt(.055,.055,1.9,10),e.controlRod);_.position.set(Math.cos(f)*.42,0,Math.sin(f)*.42),v.add(_)}return t.add(v),t.scale.setScalar(n),t},buildCompactSG(n=1){const t=new ie,e=fe.cache,i=[...lt.makeDomePts(1.15,1.15,1.05,10,!1),[1.15,5.9],[1.52,7],[1.52,9.2],...lt.makeDomePts(1.52,9.2,1.25,10,!0)],a=lt.offsetProfileInward(i,.14),s=lt.createThickCutawayLathe(i,a,36,Math.PI*.28,Math.PI*1.44,e.steelLight,e.steelForged,e.metalCut,!0);t.add(s);const r=new j(new Vt(1.06,1.06,.26,28),e.steelDark);r.position.y=1.3;const o=new j(new zt(.1,1,1.85),e.steelDark);o.position.y=.72,t.add(r,o);for(let d=0;d<5;d++){const h=.18+d*.18,p=[[-h,1.4,0],[-h,4.5+d*.22,0],[0,5+d*.26,0],[h,4.5+d*.22,0],[h,1.4,0]],u=d<3?e.pipeHot:e.pipeCold,m=lt.createPipe(p,.048,u,22,{radialSegs:12});t.add(m.mesh)}const l=new j(new Vt(.32,.38,.7,18),e.pipeSteam);l.position.y=10.65;const c=lt.createFlange(.48,.3,.16,8,e.steelLight,e.steelDark);return c.position.y=10.95,t.add(l,c),t.scale.setScalar(n),t},buildCompactPressurizer(n=1){const t=new ie,e=fe.cache,i=[...lt.makeDomePts(.78,.85,.72,10,!1),[.78,5.1],...lt.makeDomePts(.78,5.1,.72,10,!0)],a=lt.offsetProfileInward(i,.12),s=lt.createThickCutawayLathe(i,a,32,Math.PI*.25,Math.PI*1.5,e.steelForged,e.steelLight,e.metalCut,!0);t.add(s);const r=new j(new Vt(.62,.62,2.6,24),e.waterPrimary);r.position.y=2.1,r.userData.skipHighlight=!0,r.userData.isPressurizerWater=!0,t.add(r);for(let o=0;o<6;o++){const l=o/6*Math.PI*2,c=new j(new Vt(.055,.055,1.05,10),e.heaterGlow);c.position.set(Math.cos(l)*.28,1.25,Math.sin(l)*.28),c.userData.isHeaterGlow=!0,t.add(c)}for(const o of[-.25,.25]){const l=lt.createValve(.32,e.brass,e.hazardRed);l.position.set(o,6.05,0),t.add(l)}return t.scale.setScalar(n),t},buildCompactRCP(n=1){const t=new ie,e=fe.cache,i=new j(new Vt(.88,.82,1.15,28),e.steelForged);i.position.y=.75;const a=lt.createFlange(1.02,.55,.2,12,e.steelLight,e.steelDark);a.position.y=1.38,t.add(i,a);const s=new j(new Vt(.54,.6,.55,22),e.copper);s.position.y=1.72;const r=new j(new Vt(.46,.54,.9,20),e.steelLight);r.position.y=2.4,t.add(s,r);for(let p=0;p<4;p++){const u=p/4*Math.PI*2+Math.PI/4,m=new j(new zt(.12,1.2,.12),e.steelDark);m.position.set(Math.cos(u)*.56,2.25,Math.sin(u)*.56),t.add(m)}const o=new j(new Vt(.8,.8,2.05,28),e.turbineBlue);o.position.y=3.8,t.add(o);for(let p=0;p<3;p++){const u=new j(new Tn(.81,.045,8,28),e.steelDark);u.rotation.x=Math.PI/2,u.position.y=3.15+p*.65,t.add(u)}const l=new ie;l.position.y=5.02,l.userData.spinAxis="y",l.userData.spinType="pump";const c=new j(new Vt(.68,.68,.24,28),e.steelDark),d=new j(new Tn(.65,.06,10,28),e.chrome);d.rotation.x=Math.PI/2;const h=new j(new zt(1.18,.26,.14),e.craneYellow);return l.add(c,d,h),t.add(l),t.scale.setScalar(n),t},createVaporPlume(n,t,e=46,i=1){const a=new ie,s=fe.vaporSpriteTex,r=[];for(let o=0;o<e;o++){const l=new nd({map:s,color:16777215,transparent:!0,opacity:.72,depthWrite:!1,fog:!1}),c=new w0(l);c.userData.noShadow=!0,c.userData.noAO=!0;const d=o/e,h=Math.random()*Math.PI*2,p=Math.random()*t*.62;a.add(c),r.push({mesh:c,mat:l,phase:d,angle:h,radial:p,rotSpeed:(Math.random()-.5)*.35,driftX:.45+Math.random()*.65,driftZ:(Math.random()-.5)*.45,baseScale:(3.2+Math.random()*2.4)*i})}return{type:"plume",group:a,puffs:r,originY:n,height:17*i,speed:.12}},buildFractalTree(n=101,t=4,e=null,i=null){const a=mc(n),s=fe.cache,r=e||s.treeBark,o=i||s.foliageLeaf,l=[],c=[];let d=0;const h=new R(0,1,0),p=new Si,u=new R,m=new R,v=new R,g=new R,f=new ae,_=(I,F,X,z,K)=>{d++;const G=I.clone().addScaledVector(F,X),nt=Math.max(.025,z*.64),st=K<=1?7:5,V=new Vt(nt,z,X,st,1);if(g.copy(I).addScaledVector(F,X*.5),p.setFromUnitVectors(h,F),f.compose(g,p,new R(1,1,1)),V.applyMatrix4(f),l.push(V),K>=t){c.push({pos:G,scale:.85+a()*.45});return}const rt=K===0||K<3&&a()>.32?3:2,ut=a()*Math.PI*2;for(let B=0;B<rt;B++){const et=ut+B/rt*Math.PI*2+(a()-.5)*.48,dt=.42+a()*.28+K*.05,tt=Math.abs(F.y)>.9?new R(1,0,0):h;m.crossVectors(F,tt).normalize();const gt=new R().crossVectors(F,m).normalize();v.copy(F).multiplyScalar(Math.cos(dt)).addScaledVector(m,Math.cos(et)*Math.sin(dt)).addScaledVector(gt,Math.sin(et)*Math.sin(dt)).normalize(),v.y+=.16,v.normalize();const Mt=X*(.68+a()*.12),Et=nt*(.76+a()*.1),kt=I.clone().addScaledVector(F,X*(.85+B*.04));_(kt,v,Mt,Et,K+1)}K>=t-1&&c.push({pos:G,scale:.72+a()*.32})};u.set((a()-.5)*.08,1,(a()-.5)*.08).normalize();const M=2+a()*.55,x=.22+a()*.05;_(new R(0,0,0),u,M,x,0);const C=As(l,!1);for(const I of l)I.dispose();const y=new ie,T=new j(C,r);T.castShadow=!0,T.receiveShadow=!0,T.userData.renderTech=["fractal-tree","procedural-bark"],T.userData.proceduralTextures=["bark"],y.add(T);const A=new Vn(1.35,1.35),b=new Vn(1.35,1.35);b.rotateY(Math.PI*.5);const S=As([A,b],!1);A.dispose(),b.dispose();const P=new ti(S,o,c.length);P.castShadow=!0,P.receiveShadow=!0,P.userData.renderTech="alpha-masking";const L=new Se;return c.forEach((I,F)=>{L.position.copy(I.pos),L.rotation.set((a()-.5)*.5,a()*Math.PI*2,(a()-.5)*.5),L.scale.setScalar(I.scale),L.updateMatrix(),P.setMatrixAt(F,L.matrix)}),y.add(P),y.userData.renderTech="fractal-tree",y.userData.branchDepth=t,y.userData.branchCount=d,y.userData.leafCardCount=c.length*2,y.userData.proceduralTextures=["bark"],y},buildSafetyRailing(n,t=1.05,e=null,i=null,a=2.2){const s=fe.cache;e||s.steelDark;const r=i||s.craneYellow,o=new ie,l=[],c=new R(0,1,0);for(let d=0;d<n.length-1;d++){const h=new R(...n[d]),p=new R(...n[d+1]),u=p.clone().sub(h),m=u.length();if(m<.05)continue;const v=new Si().setFromUnitVectors(c,u.clone().normalize()),g=h.clone().lerp(p,.5);for(const _ of[t,t*.52]){const M=new Vt(.036,.036,m,8),x=new ae().compose(new R(g.x,g.y+_,g.z),v,new R(1,1,1));M.applyMatrix4(x),l.push(M)}const f=Math.max(1,Math.round(m/a));for(let _=0;_<=f;_++){if(d>0&&_===0)continue;const M=h.clone().lerp(p,_/f),x=new Vt(.042,.042,t,8);x.translate(M.x,M.y+t*.5,M.z),l.push(x)}}if(l.length>0){const d=As(l,!1);for(const p of l)p.dispose();const h=new j(d,r);h.castShadow=!0,h.receiveShadow=!0,h.userData.renderTech="pcss-railing",o.add(h)}return o},buildCircularSafetyRailing(n,t,e,i,a=1.05,s=null,r=16){const o=[],l=Math.max(8,r);for(let c=0;c<=l;c++){const d=t+c/l*e;o.push([Math.cos(d)*n,i,Math.sin(d)*n])}return lt.buildSafetyRailing(o,a,s,s,2.4)},createOutfallMistParticles(n={}){const{sprayRadius:t=5.4,sprayY:e=5.3,outfallLocalPos:i=new R(-5.8,3.6,-1.6),count:a=480}=n,s=new Float32Array(a*3),r=new Float32Array(a*3),o=new Float32Array(a),l=new Float32Array(a),c=new Float32Array(a),d=mc(8842);for(let m=0;m<a;m++){const v=m<Math.floor(a*.35),g=m%3===0;if(l[m]=g?1:0,o[m]=d(),v){const f=i.x+(d()-.5)*1.4,_=i.z+(d()-.5)*1.4,M=g?.85+d()*.8:i.y+(d()-.5)*.6;s[m*3]=f,s[m*3+1]=M,s[m*3+2]=_,g?(r[m*3]=(d()-.5)*1.6+.4,r[m*3+1]=1+d()*1.2,r[m*3+2]=(d()-.5)*1.6,c[m]=2.6+d()*2.2):(r[m*3]=1.2+(d()-.5)*1.4,r[m*3+1]=-.5-d()*.8,r[m*3+2]=(d()-.5)*1.5,c[m]=.75+d()*.65)}else{const f=d()*Math.PI*2,_=(.18+d()*.76)*t;s[m*3]=Math.cos(f)*_,s[m*3+1]=g?.85+d()*1.3:e-d()*1.4,s[m*3+2]=Math.sin(f)*_,g?(r[m*3]=Math.cos(f)*(.4+d()*.6),r[m*3+1]=.9+d()*1.1,r[m*3+2]=Math.sin(f)*(.4+d()*.6),c[m]=2.4+d()*2):(r[m*3]=Math.cos(f)*(.5+d()*.9),r[m*3+1]=-.6-d()*1.1,r[m*3+2]=Math.sin(f)*(.5+d()*.9),c[m]=.65+d()*.55)}}const h=new be;h.setAttribute("position",new ke(s,3)),h.setAttribute("aVelocity",new ke(r,3)),h.setAttribute("aSeed",new ke(o,1)),h.setAttribute("aKind",new ke(l,1)),h.setAttribute("aSize",new ke(c,1));const p=og(fe.mistDropletTex),u=new P0(h,p);return u.userData.renderTech="particle-mist-spray",u.userData.skipHighlight=!0,u.userData.noShadow=!0,u.userData.noAO=!0,u.frustumCulled=!1,u}};function Ug(n,t){const[e,i,a]=n;return[{id:"iso",name:"Isometric View",pos:[e+t*.78,i+t*.55,a+t*.85],target:[e,i,a]},{id:"front",name:"Front Cutaway",pos:[e,i+t*.12,a+t*1.25],target:[e,i,a]},{id:"side",name:"Side Profile",pos:[e+t*1.25,i+t*.15,a+t*.08],target:[e,i,a]},{id:"top",name:"Top Plan View",pos:[e,i+t*1.35,a+t*.25],target:[e,i,a]}]}function Cg(n){const{root:t,siteGround:e,grassFront:i,grassBack:a,auxGroup:s,rbGroup:r,thGroup:o,ctGroup:l,swGroup:c,ctBaseR:d,ctHeight:h,ctTopR:p}=n,u=fe.cache,m=new ie;m.name="EnvironmentSiteUpgrade";const v=[],g=[],f=[],_=[],M={woodGrain:[],bark:[],moss:[]},x=[],C=[],y=[];[e,i,a].forEach(V=>{V&&(V.receiveShadow=!0,V.geometry&&Fe(V.geometry))});const T=(V,rt,ut,B,et,dt,tt)=>{const gt=Math.max(48,Math.round(V*.9)),Mt=16,Et=new Vn(V,rt,gt,Mt);Fe(Et);const kt=new j(Et,u.rockEmbankment);kt.position.set(ut,B,et),kt.rotation.order="YXZ",kt.rotation.y=dt,kt.rotation.x=tt,kt.castShadow=!0,kt.receiveShadow=!0,kt.userData.renderTech="displacement-mapping",kt.userData.skipHighlight=!0,m.add(kt),_.push(kt)};T(96,4.4,4,-1.05,29.85,0,-Math.PI*.34),T(96,4.4,4,-1.05,-29.85,Math.PI,-Math.PI*.34),T(56,4.4,-45.85,-1.05,0,-Math.PI/2,-Math.PI*.34),T(56,4.4,53.85,-1.05,0,Math.PI/2,-Math.PI*.34);const A=[{w:94,d:.7,x:4,y:.08,z:27.65},{w:94,d:.7,x:4,y:.08,z:-27.65},{w:.7,d:54,x:-43.65,y:.08,z:0},{w:.7,d:54,x:51.65,y:.08,z:0}];for(const V of A){const rt=new zt(V.w,.06,V.d);Fe(rt);const ut=new j(rt,u.mossPatch);ut.position.set(V.x,V.y,V.z),ut.receiveShadow=!0,ut.userData.proceduralTextures=["moss"],ut.userData.skipHighlight=!0,m.add(ut),M.moss.push(ut)}if(l){const V=new Ia(d+.68,d+1.25,48);V.rotateX(-Math.PI/2),Fe(V);const rt=new j(V,u.mossPatch);rt.position.y=.03,rt.receiveShadow=!0,rt.userData.proceduralTextures=["moss"],rt.userData.skipHighlight=!0,l.add(rt),M.moss.push(rt)}const b=new Vn(2.4,1.8),S=[];for(let V=-38;V<=46;V+=14)S.push({x:V,y:-.55,z:28.45,ry:0}),S.push({x:V+5,y:-.55,z:-28.45,ry:Math.PI});const P=new ti(b,u.foliageVine,S.length);P.castShadow=!0,P.receiveShadow=!0,P.userData.renderTech="alpha-masking",P.userData.skipHighlight=!0;const L=new Se;S.forEach((V,rt)=>{L.position.set(V.x,V.y,V.z),L.rotation.set(V.ry===0?-.32:.32,V.ry,0),L.scale.setScalar(1),L.updateMatrix(),P.setMatrixAt(rt,L.matrix)}),m.add(P),x.push(P);const I=[{x:-34,z:24.5,seed:101,scale:1.08},{x:-14,z:24.8,seed:202,scale:.96},{x:6,z:24.3,seed:303,scale:1.12},{x:38,z:24.6,seed:404,scale:1.04},{x:-36,z:-24.6,seed:505,scale:1.05},{x:-6,z:-24.4,seed:606,scale:1.1},{x:20,z:-24.7,seed:707,scale:.98},{x:42,z:-24.3,seed:808,scale:1.06}];for(const V of I){const rt=lt.buildFractalTree(V.seed,4,u.treeBark,u.foliageLeaf);rt.position.set(V.x,.08,V.z),rt.scale.setScalar(V.scale),rt.traverse(ut=>{var B;ut.userData.skipHighlight=!0,(B=ut.userData.proceduralTextures)!=null&&B.includes("bark")&&M.bark.push(ut),ut.userData.renderTech==="alpha-masking"&&x.push(ut)}),m.add(rt),f.push(rt)}const F=new Vn(1.15,.85);F.translate(0,.42,0);const X=F.clone().rotateY(Math.PI*.5),z=As([F,X],!1);F.dispose(),X.dispose();const K=[];for(let V=-39;V<=47;V+=4.5)K.push({x:V,z:22.1+V*7%3*.4,s:.85+Math.abs(Math.sin(V))*.35}),K.push({x:V+1.5,z:-22.2-V*5%3*.4,s:.85+Math.abs(Math.cos(V))*.35});const G=new ti(z,u.foliageFern,K.length);if(G.castShadow=!0,G.receiveShadow=!0,G.userData.renderTech="alpha-masking",G.userData.skipHighlight=!0,K.forEach((V,rt)=>{L.position.set(V.x,.06,V.z),L.rotation.set(0,rt*.9,0),L.scale.setScalar(V.s),L.updateMatrix(),G.setMatrixAt(rt,L.matrix)}),m.add(G),x.push(G),r){r.traverse(ut=>{ut.isMesh&&(ut.receiveShadow=!0,ut.geometry&&Fe(ut.geometry))});const V=lt.buildCircularSafetyRailing(8.85,Math.PI*.38,Math.PI*1.58,7.4,1.05,u.craneYellow,20),rt=lt.buildCircularSafetyRailing(2.85,Math.PI*.38,Math.PI*1.58,7.4,1.05,u.craneYellow,14);V.userData.componentId="reactor-building",rt.userData.componentId="reactor-building",r.add(V,rt),C.push(V,rt)}if(o){o.traverse(dt=>{dt.isMesh&&(dt.receiveShadow=!0,dt.geometry&&Fe(dt.geometry))});const V=lt.buildSafetyRailing([[-10.4,5.65,2.95],[11.4,5.65,2.95]],1.05,u.steelDark,u.craneYellow,2.2),rt=lt.buildSafetyRailing([[-10.4,5.65,-2.95],[11.4,5.65,-2.95]],1.05,u.steelDark,u.craneYellow,2.2);V.userData.componentId="turbine-hall",rt.userData.componentId="turbine-hall",o.add(V,rt),C.push(V,rt);const ut=new zt(16.5,.14,2.2);Fe(ut);const B=new j(ut,u.woodDeck);B.position.set(-4.2,.07,9.7),B.receiveShadow=!0,B.castShadow=!0,B.userData.proceduralTextures=["woodGrain"],B.userData.componentId="turbine-hall",o.add(B),M.woodGrain.push(B),y.push(B);const et=lt.buildSafetyRailing([[-12.2,.14,10.7],[3.8,.14,10.7]],1,u.steelDark,u.craneYellow,2.2);et.userData.componentId="turbine-hall",o.add(et),C.push(et)}if(s){const V=new zt(2.2,.16,10);Fe(V);const rt=new j(V,u.woodDeck);rt.position.set(-6.6,.08,0),rt.receiveShadow=!0,rt.castShadow=!0,rt.userData.proceduralTextures=["woodGrain"],rt.userData.componentId="auxiliary",s.add(rt),M.woodGrain.push(rt),y.push(rt);const ut=lt.buildSafetyRailing([[-7.6,.16,-4.9],[-7.6,.16,4.9]],1,u.steelDark,u.craneYellow,2.2),B=lt.buildSafetyRailing([[-5.5,11,7],[5.5,11,7],[5.5,11,-7],[-5.5,11,-7],[-5.5,11,7]],1,u.steelDark,u.craneYellow,2.6);ut.userData.componentId="auxiliary",B.userData.componentId="auxiliary",s.add(ut,B),C.push(ut,B)}if(l){const rt=d+.56,ut=d+1.45,B=-Math.PI*.25,et=Math.PI*.72,dt=new Ia(rt,ut,16,1,B,et);dt.rotateX(-Math.PI/2),Fe(dt);const tt=new j(dt,u.woodDeck);tt.position.y=.96,tt.receiveShadow=!0,tt.castShadow=!0,tt.userData.proceduralTextures=["woodGrain"],tt.userData.componentId="cooling-tower",l.add(tt),M.woodGrain.push(tt),y.push(tt);const gt=lt.buildCircularSafetyRailing(d+1.38,-B-et,et,.96,1,u.craneYellow,18);gt.userData.componentId="cooling-tower",l.add(gt),C.push(gt)}const nt=(V,rt,ut=0,B=5.4,et=u.lanternEmissiveWarm,dt=16772034)=>{const tt=new ie;tt.position.set(V,0,rt),tt.rotation.y=ut;const gt=new j(new Vt(.08,.12,B,10),u.steelDark);gt.position.y=B*.5,gt.castShadow=!0;const Mt=new j(new zt(.1,.1,.95),u.steelDark);Mt.position.set(0,B-.1,.42);const Et=new j(new zt(.36,.14,.55),u.steelLight);Et.position.set(0,B-.05,.85);const kt=new j(new En(.22,12,10),et);kt.position.set(0,B-.18,.88),kt.userData.renderTech="bloom-lantern",kt.userData.noShadow=!0,kt.userData.skipHighlight=!0;const Wt=B-.25,Gt=new Ta(1.95,Wt,20,1,!0),U=Ir(dt,.22),de=new j(Gt,U);de.position.set(0,Wt*.5,.88),de.userData.renderTech="volumetric-lighting",de.userData.isVolumetricCone=!0,de.userData.noShadow=!0,de.userData.noAO=!0,de.userData.skipHighlight=!0,tt.add(gt,Mt,Et,kt,de),m.add(tt),g.push(kt),v.push(de)};for(const V of[-30,-10,10,30])nt(V,15.3,0,5.4,u.lanternEmissiveWarm,16772034),nt(V+4,20.3,Math.PI,5.4,u.lanternEmissiveWarm,16772034);if(l){for(const V of[-1.25,-.6,.05,.62]){const rt=Math.cos(V)*(d+.55),ut=Math.sin(V)*(d+.55),B=new ie;B.position.set(rt,.78,ut);const et=new j(new Vt(.08,.1,1.35,10),u.steelDark);et.position.y=.68,et.castShadow=!0;const dt=new j(new En(.18,12,10),u.lanternEmissiveCool);dt.position.y=1.42,dt.userData.renderTech="bloom-lantern",dt.userData.noShadow=!0,dt.userData.skipHighlight=!0;const tt=new j(new Ta(1.35,2.1,18,1,!0),Ir(12314367,.18));tt.position.y=.4,tt.userData.renderTech="volumetric-lighting",tt.userData.isVolumetricCone=!0,tt.userData.noShadow=!0,tt.userData.noAO=!0,tt.userData.skipHighlight=!0,B.add(et,dt,tt),l.add(B),g.push(dt),v.push(tt)}for(let V=0;V<4;V++){const rt=V/4*Math.PI*2+.4,ut=new j(new En(.24,10,8),u.beaconEmissiveRed);ut.position.set(Math.cos(rt)*p,h+.38,Math.sin(rt)*p),ut.userData.renderTech="bloom-lantern",ut.userData.noShadow=!0,ut.userData.skipHighlight=!0,l.add(ut),g.push(ut)}}const st=(V,rt,ut,B,et=u.lanternEmissiveWarm,dt=0)=>{const tt=new ie;tt.position.set(rt,ut,B),tt.rotation.y=dt;const gt=new j(new zt(.42,.24,.26),u.steelDark),Mt=new j(new En(.18,10,8),et);Mt.position.set(0,-.1,.08),Mt.userData.renderTech="bloom-lantern",Mt.userData.noShadow=!0,Mt.userData.skipHighlight=!0;const Et=new j(new Ta(1.4,3.2,16,1,!0),Ir(16770739,.2));Et.position.set(0,-1.7,.1),Et.userData.renderTech="volumetric-lighting",Et.userData.isVolumetricCone=!0,Et.userData.noShadow=!0,Et.userData.noAO=!0,Et.userData.skipHighlight=!0,tt.add(gt,Mt,Et),V.add(tt),g.push(Mt),v.push(Et)};if(s){st(s,-5.62,6.2,-3.2,u.lanternEmissiveWarm,-Math.PI/2),st(s,-5.62,6.2,3.2,u.lanternEmissiveWarm,-Math.PI/2);const V=new j(new En(.24,10,8),u.beaconEmissiveRed);V.position.set(3.5,22.35,-5.2),V.userData.renderTech="bloom-lantern",V.userData.noShadow=!0,V.userData.skipHighlight=!0,s.add(V),g.push(V)}return o&&(st(o,-6.5,6.8,8.6),st(o,6.5,6.8,8.6)),c&&st(c,0,4.4,1.4,u.lanternEmissiveCool),t.add(m),{group:m,volumetricCones:v,bloomLanterns:g,fractalTrees:f,rockEmbankments:_,proceduralMeshes:M,alphaMaskedMeshes:x,railingMeshes:C,receivingDecks:y}}function Pg(){const n=new ie,t=fe.cache,e=[],i=[],a=[],s=[],r=[],o=Fe(new zt(96,.8,56)),l=new j(o,t.groundPad);l.position.set(4,-.4,0),l.receiveShadow=!0,n.add(l);const c=new j(Fe(new zt(96,.12,6.5)),t.grass);c.position.set(4,.02,24.5),c.receiveShadow=!0;const d=c.clone();d.position.set(4,.02,-24.5),n.add(c,d);const h=new j(Fe(new zt(88,.07,4.4)),t.asphalt);h.position.set(4,.035,17.8),h.receiveShadow=!0,n.add(h);for(let J=-36;J<=44;J+=5.5){const Dt=new j(new zt(2.6,.02,.16),t.roadLine);Dt.position.set(J,.075,17.8),n.add(Dt)}const p=new ie;p.position.set(-28.5,0,-9);const u=new j(new zt(11,10.5,14),t.buildingWall);u.position.y=5.25;const m=new j(new zt(11.4,.6,14.4),t.roofSteel);m.position.y=10.7;const v=new j(new zt(3.6,1.4,2.8),t.steelLight);v.position.set(-2.2,11.7,2.5);const g=new j(new Vt(.62,1.02,22,24),t.concreteDark);g.position.set(3.5,11,-5.2);const f=new j(new Vt(.66,.72,2.4,24),t.hazardRed);f.position.set(3.5,20.4,-5.2);const _=new j(new Tn(.64,.08,8,24),t.steelDark);_.rotation.x=Math.PI/2,_.position.set(3.5,22,-5.2),p.add(u,m,v,g,f,_),lt.tagComponent(p,"auxiliary",[-6,0,-4]),n.add(p);const M=new ie;M.position.set(-18,0,0);const x=new j(new Vt(10.6,10.9,1.1,48),t.concreteDark);x.position.y=.55,M.add(x);const C=lt.createThickCutawayLathe([[9.85,1.1],[9.85,16.1]],[[9.18,1.1],[9.18,16.1]],48,Math.PI*.42,Math.PI*1.48,t.concrete,t.steelLiner,t.concreteCut,!0,!0);M.add(C),[Math.PI*.7,Math.PI*1.2,Math.PI*1.68].forEach(J=>{const Dt=new j(new zt(.75,15,.7),t.concreteDark);Dt.position.set(Math.sin(J)*9.95,8.6,Math.cos(J)*9.95),Dt.rotation.y=J,M.add(Dt)});const y=lt.makeDomePts(9.85,16.1,9.4,14,!0),T=lt.offsetProfileInward(y,.65),A=lt.createThickCutawayLathe(y,T,48,Math.PI*.42,Math.PI*1.48,t.concrete,t.steelLiner,t.concreteCut,!0,!0);lt.markExplodable(A,0,6.5,0),M.add(A);const b=lt.createManway(1.85,1.1,t.steelForged,t.steelDark);b.rotation.z=Math.PI/2,b.position.set(-9.6,4.6,1.4),M.add(b);const S=new j(new Ia(2.6,9.1,36,1,Math.PI*.35,Math.PI*1.65),t.concreteDark);S.rotation.x=-Math.PI/2,S.position.y=7.4,M.add(S);const P=new ie;P.position.y=14.8;const L=new j(new zt(17.6,.7,.55),t.craneYellow);L.position.z=.65;const I=new j(new zt(17.6,.7,.55),t.craneYellow);I.position.z=-.65;const F=new j(new zt(2.2,.85,1.9),t.steelDark);F.position.set(2.4,.2,0);const X=new j(new Vt(.055,.055,3.2,8),t.steelDark);X.position.set(2.2,-1.6,0);const z=X.clone();z.position.set(2.6,-1.6,0);const K=new j(new zt(.65,.5,.45),t.craneYellow);K.position.set(2.4,-3.2,0),P.add(L,I,F,X,z,K),lt.markExplodable(P,0,3.5,0),M.add(P),a.push({type:"polarCrane",obj:P,speed:.14}),lt.tagComponent(M,"reactor-building",[-5,0,0]),n.add(M);const G=lt.buildCompactRPV(1.12);G.position.set(-18.2,1.2,0),lt.tagComponent(G,"reactor",[0,2.5,0]),n.add(G);const nt=lt.buildCompactSG(.95);nt.position.set(-13.3,1.3,3.5),lt.tagComponent(nt,"steam-generator",[2.2,2,2.5]),n.add(nt);const st=lt.buildCompactSG(.95);st.position.set(-13.3,1.3,-3.5),lt.tagComponent(st,"steam-generator",[2.2,2,-2.5]),n.add(st);const V=lt.buildCompactPressurizer(1);V.position.set(-21.6,3.6,-3.6),lt.tagComponent(V,"pressurizer",[-2.5,2.8,-2.5]),n.add(V);const rt=lt.buildCompactRCP(.82);rt.position.set(-16.2,1.3,4.9),rt.traverse(J=>{J.userData.spinType==="pump"&&(J.userData.pumpId=1)}),lt.tagComponent(rt,"rcp",[.5,1.2,3.8]),n.add(rt);const ut=lt.buildCompactRCP(.82);ut.position.set(-16.2,1.3,-4.9),ut.traverse(J=>{J.userData.spinType==="pump"&&(J.userData.pumpId=2)}),lt.tagComponent(ut,"rcp",[.5,1.2,-3.8]),n.add(ut);const B=lt.createPipe([[-16.8,5.2,.9],[-14.8,5.2,2.2],[-13.7,2.5,3.2]],.32,t.pipeHot,40,{addFlanges:[.1,.9]}),et=lt.createPipe([[-13.3,2.1,4.2],[-15.9,1.9,4.9],[-16.9,4.7,1.4]],.3,t.pipeCold,40,{addFlanges:[.1,.9]}),dt=lt.createPipe([[-16.8,5.2,-.9],[-14.8,5.2,-2.2],[-13.7,2.5,-3.2]],.32,t.pipeHot,40,{addFlanges:[.1,.9]}),tt=lt.createPipe([[-13.3,2.1,-4.2],[-15.9,1.9,-4.9],[-16.9,4.7,-1.4]],.3,t.pipeCold,40,{addFlanges:[.1,.9]}),gt=lt.createPipe([[-16.8,5.2,-1.1],[-19.4,4.6,-2.5],[-21.6,4.1,-3.6]],.2,t.pipeHot,32);[B,et,dt,tt,gt].forEach(J=>{lt.tagComponent(J.mesh,"reactor"),n.add(J.mesh)});const Mt=lt.createFlowStream(B.curve,{count:7,color:16730918,radius:.24,speed:.34,circuit:"primary"}),Et=lt.createFlowStream(et.curve,{count:7,color:3900150,radius:.23,speed:.34,circuit:"primary"}),kt=lt.createFlowStream(dt.curve,{count:6,color:16730918,radius:.22,speed:.34,circuit:"primary"}),Wt=lt.createFlowStream(tt.curve,{count:6,color:3900150,radius:.22,speed:.34,circuit:"primary"});Mt.loopId=1,Et.loopId=1,kt.loopId=2,Wt.loopId=2,[Mt,Et,kt,Wt].forEach(J=>{n.add(J.group),i.push(J)});const Gt=new ie;Gt.position.set(7.5,0,0);const U=new j(new zt(27,.8,17),t.concreteDark);U.position.y=.4,Gt.add(U);const de=new j(new zt(27,13.5,.55),t.buildingWall);de.position.set(0,7.1,-8.25);const Kt=new j(new zt(24,1.8,.65),t.glassCut);Kt.position.set(0,11.4,-8.25);const Zt=new j(new zt(.55,13.5,17),t.buildingWall);Zt.position.set(-13.25,7.1,0);const Nt=new j(new zt(.55,13.5,17),t.buildingWall);Nt.position.set(13.25,7.1,0),Gt.add(de,Kt,Zt,Nt);for(let J=-11;J<=11;J+=5.5){const Dt=new j(new zt(.45,.75,17),t.steelDark);Dt.position.set(J,13.7,0);const ee=new j(new zt(.42,13.5,.48),t.steelDark);ee.position.set(J,7.1,-7.9),Gt.add(Dt,ee)}const he=new ie,Ft=new j(new zt(27,13.5,.45),t.buildingWall);Ft.position.set(0,7.1,8.3);const D=new j(new zt(27.4,.5,17.4),t.roofSteel);D.position.set(0,14.1,0),he.add(Ft,D),lt.markCutawayCover(he),Gt.add(he);const w=new ie;w.position.set(-3,12.1,0);const H=new j(new zt(.65,.72,15.8),t.craneYellow);H.position.x=-.5;const it=H.clone();it.position.x=.5;const ot=new j(new zt(1.6,.8,1.8),t.steelDark);ot.position.set(0,-.35,.5);const Q=new j(new Vt(.05,.05,2.2,8),t.steelDark);Q.position.set(0,-1.6,.5),w.add(H,it,ot,Q),Gt.add(w),a.push({type:"bridgeCrane",obj:w,baseX:-2,span:6.5,speed:.25});const Ct=new j(new zt(22.5,.9,6.2),t.concrete);Ct.position.set(.5,5.2,0),Gt.add(Ct);for(let J=-9.5;J<=10.5;J+=5)for(const Dt of[-2.4,2.4]){const ee=new j(new zt(1.1,4.6,1.1),t.concrete);ee.position.set(J,2.6,Dt),Gt.add(ee)}const ft=new j(new zt(9.6,3.6,4.6),t.steelForged);ft.position.set(-.2,2.7,0),Gt.add(ft);for(let J=1.8;J<=3.6;J+=.45){const Dt=new j(new Vt(.11,.11,8.8,10),t.pipeCoolingCold);Dt.rotation.z=Math.PI/2,Dt.position.set(-.2,J,2.25),Gt.add(Dt)}lt.tagComponent(Gt,"turbine-hall",[0,0,0]),n.add(Gt);const mt=new ie;mt.position.set(4.5,7.1,0);const $t=new ie;$t.userData.spinAxis="x",$t.userData.spinType="turbine";const ct=new j(new Vt(.32,.32,19.5,20),t.chrome);ct.rotation.z=Math.PI/2,ct.position.x=3.2,$t.add(ct);for(let J=0;J<4;J++){const Dt=lt.createBladedDisk(.45,.52+J*.04,20,.26,t.steelLight,t.chrome);Dt.position.x=-4.2+J*.55,$t.add(Dt)}[-.3,3.8].forEach(J=>{[-1,1].forEach(Dt=>{for(let ee=0;ee<3;ee++){const xe=lt.createBladedDisk(.5,.72+ee*.26,24,.28,t.steelLight,t.chrome);xe.position.x=J+Dt*(.35+ee*.45),$t.add(xe)}})}),mt.add($t);const bt=lt.createThickCutawayLathe([[1.32,-1.5],[1.32,1.5]],[[1.15,-1.5],[1.15,1.5]],32,Math.PI*.52,Math.PI*1.38,t.turbineBlue,t.steelDark,t.metalCut,!0,!0);bt.rotation.z=Math.PI/2,bt.position.x=-3.4,mt.add(bt),[-.3,3.8].forEach(J=>{const Dt=lt.createThickCutawayLathe([[2.08,-1.7],[2.08,1.7]],[[1.88,-1.7],[1.88,1.7]],36,Math.PI*.52,Math.PI*1.38,t.turbineBlue,t.steelDark,t.metalCut,!0,!0);Dt.rotation.z=Math.PI/2,Dt.position.x=J,mt.add(Dt)}),lt.tagComponent(mt,"steam-turbine",[0,3.2,0]),n.add(mt);const Ut=new ie;Ut.position.set(13.8,7.1,0);const Bt=[[1.92,-2.7],[1.92,-1.6],[2.05,-1.55],[2.05,-1.4],[1.92,-1.35],[1.92,-.1],[2.05,-.05],[2.05,.1],[1.92,.15],[1.92,1.35],[2.05,1.4],[2.05,1.55],[1.92,1.6],[1.92,2.7]],Tt=Bt.map(([,J])=>[1.66,J]),te=lt.createThickCutawayLathe(Bt,Tt,36,Math.PI*.52,Math.PI*1.38,t.generatorBlue,t.statorCore,t.metalCut,!0,!0);te.rotation.z=Math.PI/2,Ut.add(te);const Ot=new j(new Tn(1.28,.24,12,28),t.copper);Ot.rotation.y=Math.PI/2,Ot.position.x=-2.15;const se=Ot.clone();se.position.x=2.15;const N=new j(new Vt(.95,.95,4.8,16),t.steelDark);N.rotation.z=Math.PI/2,N.userData.spinAxis="x",N.userData.spinType="turbine";const pt=new j(new zt(1.7,2,2.1),t.steelLight);pt.position.set(3.6,0,0),Ut.add(Ot,se,N,pt),lt.tagComponent(Ut,"generator",[4.5,3,0]),n.add(Ut);const Z=new ie;[-4.2,4.2].forEach(J=>{const Dt=[...lt.makeDomePts(.95,-3.7,.8,8,!1),[.95,3.7],...lt.makeDomePts(.95,3.7,.8,8,!0)],ee=new j(new Ke(Dt.map(([tn,za])=>new W(tn,za)),28),t.steelLight);ee.rotation.z=Math.PI/2,ee.position.set(5.2,7.8,J);const xe=new j(new zt(.55,1.8,1.8),t.steelDark);xe.position.set(2.8,6.5,J);const Le=xe.clone();Le.position.set(7.6,6.5,J),Z.add(ee,xe,Le)}),lt.tagComponent(Z,"msr",[0,4.8,2.8]),n.add(Z);const at=lt.createPipe([[-13.3,10.9,3.5],[-8.5,10.6,2.6],[-2.5,9.6,1.2],[1.1,8.6,0]],.34,t.pipeSteam,44,{addFlanges:[.06,.94],addBands:!0}),yt=lt.createPipe([[-13.3,10.9,-3.5],[-8.5,10.6,-2.6],[-2.5,9.6,-1.2],[1.1,8.6,0]],.34,t.pipeSteam,44,{addFlanges:[.06,.94],addBands:!0}),_t=lt.createPipe([[2,8.2,.8],[3,8.4,4.2],[7.8,8.6,4.2],[8.3,9.2,0]],.26,t.pipeSteam,36),Xt=lt.createPipe([[6.5,1.5,2.5],[-2,1.5,4.2],[-9.2,1.8,4.2],[-12.2,7.5,3.5]],.28,t.pipeFeed,44,{addFlanges:[.08,.92]}),we=lt.createPipe([[6.5,1.5,-2.5],[-2,1.5,-4.2],[-9.2,1.8,-4.2],[-12.2,7.5,-3.5]],.28,t.pipeFeed,44,{addFlanges:[.08,.92]});[at,yt,_t,Xt,we].forEach(J=>{lt.tagComponent(J.mesh,"turbine-hall"),n.add(J.mesh)});const Te=new j(new zt(.45,9.5,7.2),t.steelDark);Te.position.set(-7.5,4.75,0),Te.castShadow=!0,Te.receiveShadow=!0,n.add(Te);const me=lt.createFlowStream(at.curve,{count:9,color:16096779,radius:.26,speed:.3,circuit:"secondary"}),an=lt.createFlowStream(yt.curve,{count:9,color:16096779,radius:.26,speed:.3,circuit:"secondary"}),pn=lt.createFlowStream(_t.curve,{count:6,color:16498468,radius:.21,speed:.32,circuit:"secondary"}),Na=lt.createFlowStream(Xt.curve,{count:10,color:440020,radius:.23,speed:.26,circuit:"secondary"});[me,an,pn,Na].forEach(J=>{n.add(J.group),i.push(J)});const We=new ie;We.position.set(32,0,-1);const Qe=[],$n=26.5,Ua=19.5;for(let J=0;J<=28;J++){const Dt=2.6+J/28*($n-2.6),ee=(Dt-Ua)/11.2,xe=5.6*Math.sqrt(1+ee*ee);Qe.push([xe,Dt])}const ka=lt.offsetProfileInward(Qe,.38),Ei=lt.createThickCutawayLathe(Qe,ka,52,Math.PI*.38,Math.PI*1.48,t.towerConcrete,t.concreteDark,t.concreteCut,!0,!0);We.add(Ei);const oa=Qe[Qe.length-1][0],Xn=new j(new Tn(oa,.26,10,48),t.concreteDark);Xn.rotation.x=Math.PI/2,Xn.position.y=$n,We.add(Xn);const Ae=Qe[0][0],Oa=new Vt(.18,.22,3.1,10),la=32,Ba=new ti(Oa,t.concreteDark,la),Ti=new Se;for(let J=0;J<la;J++){const Dt=J/la*Math.PI*2;Ti.position.set(Math.cos(Dt)*(Ae-.1),1.4,Math.sin(Dt)*(Ae-.1)),Ti.rotation.set(0,-Dt,J%2===0?.34:-.34),Ti.updateMatrix(),Ba.setMatrixAt(J,Ti.matrix)}We.add(Ba);const E=new j(new Vt(Ae+.55,Ae+.7,1,48,1,!0),t.concreteDark);E.position.y=.5;const k=new j(new Vt(Ae+.55,Ae+.55,.25,48),t.concreteDark);k.position.y=.12;const $=new Os(new $o(Ae+.3,48),{clipBias:.003,flowMap:fe.waterFlowMap,normalMap:fe.waterNormalTex,flowSpeed:.42,foamIntensity:.58,waterTint:1265263});$.rotation.x=-Math.PI/2,$.position.y=.71,$.name="basinWater",We.add(E,k,$),s.push($);const q=new j(new Tn(Ae-.1,.22,8,44),t.concreteDark);q.rotation.x=Math.PI/2,q.position.y=2.9;const O=new j(new Vt(Ae-.6,Ae-.4,1.3,36),t.fillPack);O.position.y=4.2;const ht=new j(new Vt(.65,.75,5.8,18),t.pipeCoolingWarm);ht.position.y=3;const xt=new j(new Tn(Ae*.52,.22,12,32),t.pipeCoolingWarm);xt.rotation.x=Math.PI/2,xt.position.y=5.6;for(let J=0;J<6;J++){const Dt=J/6*Math.PI*2,ee=new j(new Vt(.11,.11,Ae*.65,10),t.pipeCoolingWarm);ee.rotation.z=Math.PI/2,ee.rotation.y=Dt,ee.position.set(Math.cos(Dt)*Ae*.32,5.6,-Math.sin(Dt)*Ae*.32),We.add(ee)}We.add(q,O,ht,xt);const At=lt.createOutfallMistParticles({sprayRadius:Ae*.72,sprayY:5.3,outfallLocalPos:new R(-5.8,3.2,-1.6),count:480});We.add(At),r.push(At);const Rt=lt.createVaporPlume($n-3.2,6.2,46,1.2);We.add(Rt.group),a.push(Rt),lt.tagComponent(We,"cooling-tower",[7,0,0]),n.add(We);const Ht=lt.createPipe([[9.5,2.2,-2.5],[18.5,1.4,-3.2],[25.5,1.4,-2.8],[32,5.2,-1]],.4,t.pipeCoolingWarm,44,{addFlanges:[.1,.85]}),qt=lt.createPipe([[32,.9,4.5],[24,.9,5.6],[16.5,1.2,3.8],[9.5,1.8,1.8]],.4,t.pipeCoolingCold,44,{addFlanges:[.1,.85]});[Ht,qt].forEach(J=>{lt.tagComponent(J.mesh,"cooling-tower"),n.add(J.mesh)});const Lt=lt.createFlowStream(Ht.curve,{count:9,color:6333946,radius:.28,speed:.22,circuit:"cooling"}),re=lt.createFlowStream(qt.curve,{count:9,color:1920728,radius:.28,speed:.22,circuit:"cooling"});[Lt,re].forEach(J=>{n.add(J.group),i.push(J)});const Qt=new ie;Qt.position.set(17.5,0,11.2);const ye=new j(new zt(5.6,.35,4.6),t.concreteDark);ye.position.y=.175;const Oe=new j(new zt(3.4,2.7,2.4),t.switchyard);Oe.position.y=1.65;const oe=new j(new Vt(.45,.45,2.6,16),t.steelLight);oe.rotation.z=Math.PI/2,oe.position.set(0,3.45,-.7),Qt.add(ye,Oe,oe),[-1.95,1.95].forEach(J=>{for(let Dt=-2;Dt<=2;Dt++){const ee=new j(new zt(.45,2.1,.08),t.steelLight);ee.position.set(J,1.65,Dt*.38),Qt.add(ee)}});for(let J=-1;J<=1;J++){const Dt=new j(new Vt(.11,.2,1.85,16),t.porcelain);Dt.position.set(J*.95,3.85,.4),Qt.add(Dt);for(let xe=0;xe<5;xe++){const Le=new j(new Vt(.24,.24,.08,16),t.porcelain);Le.position.set(J*.95,3.25+xe*.28,.4),Qt.add(Le)}const ee=lt.createPipe([[0,6.2,-9.8],[J*.7,3.2,-4.5],[J*.95,2.6,-1.2]],.14,t.steelLight,20);Qt.add(ee.mesh)}const Pt=9.5,$e=2,ue=12.5,sn=new R(0,1,0);[[-.85,-.85],[.85,-.85],[-.85,.85],[.85,.85]].forEach(([J,Dt])=>{const ee=new R(Pt+J,0,$e+Dt),Le=new R(Pt+J*.34,ue,$e+Dt*.34).clone().sub(ee),tn=new j(new Vt(.065,.11,Le.length(),8),t.steelDark);tn.position.copy(ee).addScaledVector(Le,.5),tn.quaternion.setFromUnitVectors(sn,Le.normalize()),Qt.add(tn)}),[3.2,6.4,9.5].forEach(J=>{const ee=(1-J/ue*.66)*1.7,xe=new j(new zt(ee,.12,ee),t.steelDark);xe.position.set(Pt,J,$e),Qt.add(xe)});const Be=new j(new zt(5.2,.22,.32),t.steelDark);Be.position.set(Pt,11.2,$e),Qt.add(Be);for(let J=-1;J<=1;J++){const Dt=lt.createPipe([[J*.95,4.75,.4],[Pt*.48+J*1.4,7.2,1.2],[Pt+J*2,11.1,$e]],.045,t.steelDark,24);Qt.add(Dt.mesh)}lt.tagComponent(Qt,"switchyard",[2,0,3]),n.add(Qt);const ri=Cg({root:n,siteGround:l,grassFront:c,grassBack:d,auxGroup:p,rbGroup:M,thGroup:Gt,ctGroup:We,swGroup:Qt,ctBaseR:Ae,ctHeight:$n,ctTopR:oa});return e.push({id:"lbl-aux",title:"Auxiliary / CVCS",system:"auxiliary",pos:new R(-28.5,13.4,-9),componentId:"auxiliary"},{id:"lbl-rb",title:"Containment",system:"safety",pos:new R(-19.5,27.6,-1),componentId:"reactor-building"},{id:"lbl-rpv",title:"RPV Core",system:"primary",pos:new R(-18.2,9.2,.5),componentId:"reactor"},{id:"lbl-sg",title:"Steam Gen",system:"primary",pos:new R(-12.6,12.6,3.8),componentId:"steam-generator"},{id:"lbl-pzr",title:"Pressurizer",system:"primary",pos:new R(-22.2,11.4,-3.8),componentId:"pressurizer"},{id:"lbl-rcp",title:"RCP Pumps",system:"primary",pos:new R(-16.2,3.8,7.2),componentId:"rcp"},{id:"lbl-th",title:"Turbine Hall",system:"secondary",pos:new R(7.5,16.4,-3.5),componentId:"turbine-hall"},{id:"lbl-st",title:"Turbine",system:"secondary",pos:new R(2.8,10.6,-.5),componentId:"steam-turbine"},{id:"lbl-msr",title:"MSR",system:"secondary",pos:new R(6.2,9.6,5.4),componentId:"msr"},{id:"lbl-gen",title:"Generator",system:"electrical",pos:new R(15.2,10.8,.5),componentId:"generator"},{id:"lbl-sw",title:"400 kV Switchyard",system:"electrical",pos:new R(21.5,9.5,12.5),componentId:"switchyard"},{id:"lbl-ct",title:"Cooling Tower",system:"cooling",pos:new R(27.5,20.5,2.5),componentId:"cooling-tower"}),{group:n,labels:e,flows:i,animatables:a,reflectors:s,particleSystems:r,siteUpgrade:ri,viewpoints:vi}}const gc={plant:async()=>Pg,"reactor-building":async()=>(await vn(async()=>{const{buildReactorBuildingScene:n}=await import("./containment-DKa3448Z.js");return{buildReactorBuildingScene:n}},[],import.meta.url)).buildReactorBuildingScene,reactor:async()=>(await vn(async()=>{const{primaryBuilders:n}=await import("./primary-C8SHTBhd.js");return{primaryBuilders:n}},[],import.meta.url)).primaryBuilders.reactor,"fuel-assembly":async()=>(await vn(async()=>{const{primaryBuilders:n}=await import("./primary-C8SHTBhd.js");return{primaryBuilders:n}},[],import.meta.url)).primaryBuilders["fuel-assembly"],"steam-generator":async()=>(await vn(async()=>{const{primaryBuilders:n}=await import("./primary-C8SHTBhd.js");return{primaryBuilders:n}},[],import.meta.url)).primaryBuilders["steam-generator"],pressurizer:async()=>(await vn(async()=>{const{primaryBuilders:n}=await import("./primary-C8SHTBhd.js");return{primaryBuilders:n}},[],import.meta.url)).primaryBuilders.pressurizer,rcp:async()=>(await vn(async()=>{const{primaryBuilders:n}=await import("./primary-C8SHTBhd.js");return{primaryBuilders:n}},[],import.meta.url)).primaryBuilders.rcp,"turbine-hall":async()=>(await vn(async()=>{const{secondaryBuilders:n}=await import("./secondary-BGdN33ci.js");return{secondaryBuilders:n}},[],import.meta.url)).secondaryBuilders["turbine-hall"],"steam-turbine":async()=>(await vn(async()=>{const{secondaryBuilders:n}=await import("./secondary-BGdN33ci.js");return{secondaryBuilders:n}},[],import.meta.url)).secondaryBuilders["steam-turbine"],generator:async()=>(await vn(async()=>{const{secondaryBuilders:n}=await import("./secondary-BGdN33ci.js");return{secondaryBuilders:n}},[],import.meta.url)).secondaryBuilders.generator,msr:async()=>(await vn(async()=>{const{secondaryBuilders:n}=await import("./secondary-BGdN33ci.js");return{secondaryBuilders:n}},[],import.meta.url)).secondaryBuilders.msr,"cooling-tower":async()=>(await vn(async()=>{const{secondaryBuilders:n}=await import("./secondary-BGdN33ci.js");return{secondaryBuilders:n}},[],import.meta.url)).secondaryBuilders["cooling-tower"]};async function Ag(n){return await(gc[n]||gc.plant)()}function Rg(n){try{const t=n.getContext();if(!t)return!1;let e="";const i=t.getExtension("WEBGL_debug_renderer_info");return i&&(e=String(t.getParameter(i.UNMASKED_RENDERER_WEBGL)||"")),e||(e=String(t.getParameter(t.RENDERER)||"")),/SwiftShader|llvmpipe|Software|Mesa OffScreen/i.test(e)}catch{return!1}}class Dg{constructor(t,e){this.camera=t,this.dom=e,this.target=new R(6,10,0),this.targetGoal=this.target.clone(),this.spherical=new K0(72,Math.PI*.36,Math.PI*.24),this.sphericalGoal=this.spherical.clone(),this.minDistance=4,this.maxDistance=145,this.dampingFactor=11.5,this.transition=null,this.mode=null,this.prevX=0,this.prevY=0,this.downX=0,this.downY=0,this.hasMoved=!1,this.pinchDist=0,this.touches=new Map,this._offset=new R,this._right=new R,this._up=new R,this._bindEvents(),this.applySpherical()}_bindEvents(){this.dom.addEventListener("contextmenu",e=>e.preventDefault()),this.dom.addEventListener("pointerdown",e=>{try{this.dom.setPointerCapture(e.pointerId)}catch{}if(this.touches.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.transition&&(this.targetGoal.copy(this.target),this._offset.subVectors(this.camera.position,this.target),this.spherical.setFromVector3(this._offset),this.sphericalGoal.copy(this.spherical),this.transition=null),this.touches.size===1)this.downX=this.prevX=e.clientX,this.downY=this.prevY=e.clientY,this.hasMoved=!1,this.mode=e.button===2||e.shiftKey?"pan":"orbit";else if(this.touches.size===2){const i=Array.from(this.touches.values());this.pinchDist=Math.hypot(i[0].x-i[1].x,i[0].y-i[1].y),this.prevX=(i[0].x+i[1].x)/2,this.prevY=(i[0].y+i[1].y)/2,this.hasMoved=!0,this.mode="pinch"}}),this.dom.addEventListener("pointermove",e=>{if(!this.touches.has(e.pointerId))return;if(this.touches.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.mode==="pinch"&&this.touches.size>=2){const s=Array.from(this.touches.values()),r=Math.hypot(s[0].x-s[1].x,s[0].y-s[1].y),o=(s[0].x+s[1].x)/2,l=(s[0].y+s[1].y)/2;this.pinchDist>0&&this.zoomBy((this.pinchDist-r)*.08),this.panBy(o-this.prevX,l-this.prevY),this.pinchDist=r,this.prevX=o,this.prevY=l;return}const i=e.clientX-this.prevX,a=e.clientY-this.prevY;Math.hypot(e.clientX-this.downX,e.clientY-this.downY)>6&&(this.hasMoved=!0),this.mode==="orbit"?(this.sphericalGoal.theta-=i*.0062,this.sphericalGoal.phi=Math.max(.1,Math.min(Math.PI*.495,this.sphericalGoal.phi-a*.0062))):this.mode==="pan"&&this.panBy(i,a),this.prevX=e.clientX,this.prevY=e.clientY});const t=e=>{if(this.touches.delete(e.pointerId),this.touches.size===0)this.mode=null;else if(this.touches.size===1){const i=Array.from(this.touches.values())[0];this.prevX=i.x,this.prevY=i.y,this.mode="orbit"}};this.dom.addEventListener("pointerup",t),this.dom.addEventListener("pointercancel",t),this.dom.addEventListener("wheel",e=>{e.preventDefault(),this.transition&&(this.targetGoal.copy(this.target),this._offset.subVectors(this.camera.position,this.target),this.spherical.setFromVector3(this._offset),this.sphericalGoal.copy(this.spherical),this.transition=null),this.zoomBy(e.deltaY*.0014*this.sphericalGoal.radius)},{passive:!1})}zoomBy(t){this.sphericalGoal.radius=Math.max(this.minDistance,Math.min(this.maxDistance,this.sphericalGoal.radius+t))}panBy(t,e){const i=this.sphericalGoal.radius*.0013;this._right.setFromMatrixColumn(this.camera.matrix,0),this._up.setFromMatrixColumn(this.camera.matrix,1),this.targetGoal.addScaledVector(this._right,-t*i),this.targetGoal.addScaledVector(this._up,e*i),this.targetGoal.y=Math.max(-4,Math.min(34,this.targetGoal.y))}applySpherical(){this._offset.setFromSpherical(this.spherical),this.camera.position.copy(this.target).add(this._offset),this.camera.lookAt(this.target)}flyTo(t,e,i=.85){const a=this.camera.position.clone(),s=this.target.clone(),r=new R(t[0],t[1],t[2]),o=new R(e[0],e[1],e[2]);this.transition={fromPos:a,fromTarget:s,toPos:r,toTarget:o,startTime:performance.now(),durationMs:Math.max(80,i*1e3)}}update(t){if(this.transition){const o=Math.min(1,(performance.now()-this.transition.startTime)/this.transition.durationMs),l=o<.5?4*o*o*o:1-Math.pow(-2*o+2,3)/2;return this.camera.position.lerpVectors(this.transition.fromPos,this.transition.toPos,l),this.target.lerpVectors(this.transition.fromTarget,this.transition.toTarget,l),this.camera.lookAt(this.target),this._offset.subVectors(this.camera.position,this.target),this.spherical.setFromVector3(this._offset),this.sphericalGoal.copy(this.spherical),this.targetGoal.copy(this.target),o>=1?(this.transition=null,!0):!1}const e=1-Math.exp(-this.dampingFactor*t),i=Math.abs(this.sphericalGoal.radius-this.spherical.radius),a=Math.abs(this.sphericalGoal.phi-this.spherical.phi),s=Math.abs(this.sphericalGoal.theta-this.spherical.theta),r=this.target.distanceToSquared(this.targetGoal);return(i>1e-4||a>1e-5||s>1e-5||r>1e-6)&&(this.spherical.radius+=(this.sphericalGoal.radius-this.spherical.radius)*e,this.spherical.phi+=(this.sphericalGoal.phi-this.spherical.phi)*e,this.spherical.theta+=(this.sphericalGoal.theta-this.spherical.theta)*e,this.target.lerp(this.targetGoal,e),this.applySpherical()),!1}}const pe={renderer:null,scene:null,camera:null,controls:null,postprocessing:null,dirKey:null,skyDome:null,grid:null,envRT:null,containerEl:null,raycaster:new Y0,pointer:new W,clock:new cd,activeSceneData:null,sceneCache:new Map,highlightedMeshes:[],lastHoverCheck:0,lastTelemetryAt:0,_loadSeq:0,_animFrameId:null,_frameCounter:0,_onResizeBound:null,isSoftwareRenderer:!1,isReady:!1,callbacks:{},_tmpPos:new R,_tmpTan:new R,_tmpLook:new R,_sunDir:new R(.55,.72,.42).normalize(),_sceneBox:new ai,_sceneCenter:new R,_sceneSize:new R,setCallbacks(n){this.callbacks=n||{}},init(n){if(!n)return!1;this.containerEl=n,dg();const t=Math.max(1,n.clientWidth||window.innerWidth),e=Math.max(1,n.clientHeight||window.innerHeight);try{this.renderer=new M0({antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.isSoftwareRenderer=Rg(this.renderer),Os.isSoftwareMode=this.isSoftwareRenderer;const l=this.isSoftwareRenderer?.25:1.5;this.renderer.setPixelRatio(this.isSoftwareRenderer?.25:Math.min(window.devicePixelRatio||1,l)),this.renderer.setSize(t,e),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Co,this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0,this.renderer.toneMapping=Po,this.renderer.toneMappingExposure=1,this.renderer.outputColorSpace=Ne,n.innerHTML="",n.appendChild(this.renderer.domElement)}catch(l){return console.error("WebGL initialization failed:",l),!1}this.scene=new y0,this.scene.background=new It(13492464),this.scene.fog=new Ho(14214898,130,320),this.camera=new en(42,t/e,.25,420),this.skyDome=this._createSkyDome(),this.scene.add(this.skyDome),this.envRT=this._createStudioEnvironment(),this.envRT&&(this.scene.environment=this.envRT.texture);const i=new $0(16054524,7307151,.56);this.scene.add(i);const a=new Ar(16774628,1.32);hc(a,new R(4,8,0),62,this.isSoftwareRenderer?1024:2048),this.scene.add(a),this.scene.add(a.target),this.dirKey=a;const s=new Ar(13952762,.4);s.position.set(-48,26,-34),this.scene.add(s);const r=new Ar(15660799,.44);r.position.set(-18,36,-58),this.scene.add(r);const o=new Z0(130,52,10465474,12832989);return o.position.y=-.06,o.material.transparent=!0,o.material.opacity=.28,o.userData.noAO=!0,this.scene.add(o),this.grid=o,fe.init(this.renderer),this.controls=new Dg(this.camera,this.renderer.domElement),this.postprocessing=new bg(this.renderer,this.scene,this.camera,t,e,{isSoftware:this.isSoftwareRenderer}),this.renderer.domElement.addEventListener("pointerup",l=>{l.button!==0||this.controls.hasMoved||this._handlePick(l.clientX,l.clientY)}),this.renderer.domElement.addEventListener("pointermove",l=>{if(this.controls.mode!==null){this.renderer.domElement.style.cursor="grabbing";return}const c=performance.now();if(c-this.lastHoverCheck<70)return;this.lastHoverCheck=c;const d=this._raycastComponent(l.clientX,l.clientY);this.renderer.domElement.style.cursor=d?"pointer":"grab"}),this._onResizeBound=()=>this._onResize(n),window.addEventListener("resize",this._onResizeBound),typeof ResizeObserver<"u"&&(this._resizeObserver=new ResizeObserver(this._onResizeBound),this._resizeObserver.observe(n)),this._frameCounter=0,this.isReady=!0,!0},_createSkyDome(){const n=new En(240,24,16),t=new Ee({uniforms:{uTopColor:{value:new It(8368348)},uHorizonColor:{value:new It(14412020)},uGroundColor:{value:new It(8951460)},uSunDir:{value:this._sunDir},uSunColor:{value:new It(16774360)}},vertexShader:`
        varying vec3 vWorldDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(position);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform vec3 uTopColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uGroundColor;
        uniform vec3 uSunDir;
        uniform vec3 uSunColor;
        varying vec3 vWorldDir;
        void main() {
          vec3 d = normalize(vWorldDir);
          float h = d.y;
          vec3 sky = h >= 0.0
            ? mix(uHorizonColor, uTopColor, pow(clamp(h, 0.0, 1.0), 0.55))
            : mix(uHorizonColor, uGroundColor, pow(clamp(-h, 0.0, 1.0), 0.5));
          float sunAmt = max(dot(d, normalize(uSunDir)), 0.0);
          sky += uSunColor * (pow(sunAmt, 36.0) * 0.55 + pow(sunAmt, 420.0) * 0.9);
          gl_FragColor = vec4(sky, 1.0);
        }
      `,side:Ze,depthWrite:!1,fog:!1}),e=new j(n,t);return e.userData.noShadow=!0,e.userData.noAO=!0,e.userData.skipHighlight=!0,e},_createStudioEnvironment(){try{const e=document.createElement("canvas");e.width=256,e.height=128;const i=e.getContext("2d"),a=i.createLinearGradient(0,0,0,128);a.addColorStop(0,"#d8e8f8"),a.addColorStop(.32,"#e6f0f8"),a.addColorStop(.49,"#d6e1ec"),a.addColorStop(.51,"#6f7c8a"),a.addColorStop(1,"#3e4957"),i.fillStyle=a,i.fillRect(0,0,256,128);const s=[[45,19,55,17,"rgba(255, 253, 245, 0.90)"],[140,15,65,16,"rgba(255, 255, 255, 0.90)"],[212,22,35,14,"rgba(235, 245, 255, 0.85)"]];for(const[c,d,h,p,u]of s)i.save(),i.filter="blur(4px)",i.fillStyle=u,i.fillRect(c-h/2,d-p/2,h,p),i.restore();const r=new ra(e);r.mapping=Ds,r.colorSpace=Ne;const o=new yo(this.renderer);o.compileEquirectangularShader();const l=o.fromEquirectangular(r);return r.dispose(),o.dispose(),l}catch{return null}},_indexDynamicNodes(n){const t={turbines:[],pumps:[],rods:[],pzrWaters:[],coreGlows:[],coreLights:[],heaters:[],cutawayCovers:[],explodables:[]};return n.traverse(e=>{const i=e.userData;i.isCutawayCover&&t.cutawayCovers.push(e),i.basePos&&i.explodeOffset&&t.explodables.push(e),i.spinType==="turbine"?t.turbines.push(e):i.spinType==="pump"&&t.pumps.push(e),i.isControlRodGroup&&t.rods.push(e),i.isPressurizerWater&&t.pzrWaters.push(e),i.isCoreGlow&&e.material&&t.coreGlows.push(e),i.isCoreLight&&t.coreLights.push(e),i.isHeaterGlow&&e.material&&t.heaters.push(e)}),t},_onResize(n){if(!this.renderer||!this.camera||!n)return;const t=Math.max(1,n.clientWidth),e=Math.max(1,n.clientHeight);this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e),this.postprocessing&&this.postprocessing.setSize(t,e)},async loadScene(n){const t=++this._loadSeq;this.clearHighlight();let e=this.sceneCache.get(n);if(!e){const a=await Ag(n);if(t!==this._loadSeq)return;e=a(),e.sceneId=n,e._dyn=this._indexDynamicNodes(e.group),this._sceneBox.setFromObject(e.group),e._center=this._sceneBox.getCenter(new R),this._sceneBox.getSize(this._sceneSize),e._span=Math.max(14,Math.max(this._sceneSize.x,this._sceneSize.y,this._sceneSize.z)*.65),e._minY=this._sceneBox.min.y,this.sceneCache.set(n,e)}this.activeSceneData&&this.activeSceneData.group&&this.activeSceneData!==e&&this.scene.remove(this.activeSceneData.group),this.activeSceneData=e,e.group.parent||this.scene.add(e.group),wt.set({currentSceneId:n}),this.applyCutaway(wt.state.cutaway),this.applyFlowVisibility(wt.state.flowVisible),wt.state.explodeProgress=wt.state.exploded?1:0,this._applyExplodeOffsets(wt.state.explodeProgress),this.dirKey&&(hc(this.dirKey,e._center,e._span,this.isSoftwareRenderer?1024:2048),this._sunDir.copy(this.dirKey.position).sub(this.dirKey.target.position).normalize(),this.renderer&&(this.renderer.shadowMap.needsUpdate=!0)),this.grid&&(this.grid.position.y=n==="plant"?-.06:Math.min(-.06,e._minY-.15),this.grid.scale.setScalar(n==="plant"?1:.45)),this.controls.minDistance=n==="plant"?7:3.5,this.controls.maxDistance=n==="plant"?145:75,un.setLabels(e.labels);const i=e.viewpoints[0];this.controls.flyTo(i.pos,i.target,.85),wt.set({activeCameraPreset:i.id||"iso"})},setCameraPreset(n){if(!this.activeSceneData)return!1;const e=(this.activeSceneData.viewpoints||vi).find(i=>i.id===n)||vi.find(i=>i.id===n);return e?(wt.set({activeCameraPreset:e.id}),this.controls.flyTo(e.pos,e.target,.8),this.callbacks.onToast&&this.callbacks.onToast(`View: ${e.name}`),!0):!1},flyTo(n,t,e=.85){return this.controls?(this.controls.flyTo(n,t,e),!0):!1},resetCamera(){if(!this.activeSceneData)return;const n=this.activeSceneData.viewpoints[0]||vi[0];wt.set({activeCameraPreset:n.id||"iso"}),this.controls.flyTo(n.pos,n.target,.8)},goToViewpointIndex(n){if(!this.activeSceneData)return;const t=this.activeSceneData.viewpoints,e=(n%t.length+t.length)%t.length,i=t[e];wt.set({activeCameraPreset:i.id||"iso"}),this.controls.flyTo(i.pos,i.target,.8),this.callbacks.onToast&&this.callbacks.onToast(`View: ${i.name}`)},async goToPresetId(n){if(!this.activeSceneData)return;const e=this.activeSceneData.viewpoints.findIndex(i=>i.id===n);e>=0?this.goToViewpointIndex(e):(await this.loadScene("plant"),this.setCameraPreset(n))},toggleCutaway(n){const t=typeof n=="boolean"?n:!wt.state.cutaway;return wt.set({cutaway:t}),this.applyCutaway(t),t},applyCutaway(n){if(!(!this.activeSceneData||!this.activeSceneData._dyn)){for(const t of this.activeSceneData._dyn.cutawayCovers)t.visible=!n;this.renderer&&(this.renderer.shadowMap.needsUpdate=!0)}},toggleExplode(n){const t=typeof n=="boolean"?n:!wt.state.exploded;return wt.set({exploded:t}),t},toggleFlow(n){const t=typeof n=="boolean"?n:!wt.state.flowVisible;return wt.set({flowVisible:t}),this.applyFlowVisibility(t),t},applyFlowVisibility(n){if(this.activeSceneData)for(const t of this.activeSceneData.flows)t.group.visible=n},setLabelFilter(n){const t=n||"all";wt.set({labelFilter:t}),un.setFilter(t)},setLabelsVisible(n){const t=!!n;wt.set({labelsVisible:t}),un.setVisible(t)},_applyExplodeOffsets(n){if(!this.activeSceneData||!this.activeSceneData._dyn)return;const t=n<.5?2*n*n:1-Math.pow(-2*n+2,2)/2;for(const e of this.activeSceneData._dyn.explodables)e.position.copy(e.userData.basePos).addScaledVector(e.userData.explodeOffset,t);this.renderer&&(this.renderer.shadowMap.needsUpdate=!0)},_raycastComponent(n,t){if(!this.activeSceneData||!this.renderer)return null;const e=this.renderer.domElement.getBoundingClientRect();this.pointer.x=(n-e.left)/e.width*2-1,this.pointer.y=-((t-e.top)/e.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera);const i=this.raycaster.intersectObjects(this.activeSceneData.group.children,!0);for(const a of i){const s=a.object;if(!s.visible||s.isSprite||s.isPoints||s.userData&&(s.userData.skipHighlight||s.userData.isVolumetricCone))continue;let r=!1,o=s;for(;o;){if(o.userData&&o.userData.isFlowGroup){r=!0;break}o=o.parent}if(!r){for(o=s;o&&!o.userData.componentId;)o=o.parent;if(o&&o.userData.componentId)return o.userData.componentId}}return null},_handlePick(n,t){const e=this._raycastComponent(n,t);this.highlightComponent(e),this.callbacks.onSelectComponent&&this.callbacks.onSelectComponent(e||null)},clearHighlight(){for(const n of this.highlightedMeshes)n.mesh&&n.origMat&&(n.hiMat&&n.hiMat.dispose&&n.hiMat.dispose(),n.mesh.material=n.origMat);this.highlightedMeshes=[]},highlightComponent(n){this.clearHighlight(),!(!this.activeSceneData||!n)&&n!=="plant"&&this.activeSceneData.group.traverse(t=>{if(t.isMesh&&t.visible&&t.userData.componentId===n&&!t.userData.isCutawayCover&&!t.userData.skipHighlight){if(t.material&&(t.material.transparent||t.material.isShaderMaterial))return;const e=t.material;if(e&&e.clone){const i=e.clone();i.emissive&&(i.emissive=new It(14251782),i.emissiveIntensity=.28),t.material=i,this.highlightedMeshes.push({mesh:t,origMat:e,hiMat:i})}}})},getSceneInfo(){let n=0,t=0;this.activeSceneData&&this.activeSceneData.group&&this.activeSceneData.group.traverse(a=>{if(a.isMesh&&a.visible){n++;const s=a.geometry;if(s){const r=a.isInstancedMesh?a.count:1,o=s.index?s.index.count/3:s.attributes.position?s.attributes.position.count/3:0;t+=Math.round(o*r)}}});const e=this.renderer?this.renderer.info:null,i=this.postprocessing&&this.postprocessing.lastSceneDrawCalls>0?this.postprocessing.lastSceneDrawCalls:e?e.render.calls:0;return{sceneId:wt.state.currentSceneId,meshCount:n,triangleCount:t,drawCalls:i,textures:e?e.memory.textures:0,programs:e&&e.programs?e.programs.length:0}},getRenderingAudit(){const n=this.activeSceneData?this.activeSceneData.group:null;let t=0,e=0,i=!1,a=0,s=99,r=999,o=0,l=0,c=1,d=!0,h=0,p=0,u=0,m=0,v=0,g=0;const f=new Set;let _=0,M=0,x=!1,C=0,y=0,T=0,A=0,b=!1,S=0,P=0,L=99;n&&n.traverse(z=>{var G,nt;const K=z.userData||{};if(K.renderTech==="fractal-tree"&&(a++,typeof K.branchDepth=="number"&&(s=Math.min(s,K.branchDepth)),typeof K.branchCount=="number"&&(r=Math.min(r,K.branchCount),o+=K.branchCount)),K.renderTech==="pcss-railing"&&z.castShadow&&m++,(K.isVolumetricCone||K.renderTech==="volumetric-lighting")&&S++,K.renderTech==="bloom-lantern"&&z.material&&(P++,typeof z.material.emissiveIntensity=="number"&&(L=Math.min(L,z.material.emissiveIntensity))),Array.isArray(K.proceduralTextures)&&(K.proceduralTextures.includes("woodGrain")&&h++,K.proceduralTextures.includes("bark")&&p++,K.proceduralTextures.includes("moss")&&u++),z.isFlowReflector){_++;const st=z.getRenderTarget&&z.getRenderTarget();st&&st.texture&&M++;const V=z.material&&z.material.uniforms;V&&V.tDiffuse&&V.textureMatrix&&V.tFlowMap&&V.tNormalMap&&V.uTime&&V.uFlowSpeed&&(x=!0,C=V.uTime.value,y=V.uFlowSpeed.value)}if(z.isPoints&&K.renderTech==="particle-mist-spray"){T++;const st=z.geometry&&z.geometry.getAttribute("position");st&&(A+=st.count),z.material&&z.material.uniforms&&((G=z.material.uniforms.uSprite)!=null&&G.value)&&(b=!0)}if(z.isMesh&&z.material&&!Array.isArray(z.material)){const st=z.material;f.has(st)||(f.add(st),st.aoMap&&g++),st.displacementMap&&K.renderTech==="displacement-mapping"&&(t++,e=Math.max(e,st.displacementScale||0),st.normalMap&&(i=!0)),st.alphaTest>=.45&&(K.renderTech==="alpha-masking"||z.isInstancedMesh)&&(l++,c=Math.min(c,st.alphaTest),st.transparent&&(d=!1)),z.receiveShadow&&((nt=K.proceduralTextures)!=null&&nt.includes("woodGrain")||st===fe.cache.concrete||st===fe.cache.concreteDark)&&v++}});const I=hg(this.renderer),F=this.postprocessing?this.postprocessing.getAudit():null,X=fe.proceduralRegistry||{};return{sceneId:wt.state.currentSceneId,displacementMapping:{active:t>0&&e>.5&&i,meshCount:t,maxDisplacementScale:e,hasNormalMap:i},fractalTrees:{active:a>=6&&s>=3&&r>=20,treeCount:a,minBranchDepth:a>0?s:0,minBranchCount:a>0?r:0,totalBranches:o},alphaMasking:{active:l>0&&c>=.45&&d,meshCount:l,minAlphaTest:l>0?c:0,allNonTransparent:d},proceduralTextures:{active:!!(X.woodGrain&&X.bark&&X.moss&&h>0&&p>0&&u>0),registryKeys:Object.keys(X),woodGrainDims:X.woodGrain?`${X.woodGrain.width}x${X.woodGrain.height}`:"0x0",barkDims:X.bark?`${X.bark.width}x${X.bark.height}`:"0x0",mossDims:X.moss?`${X.moss.width}x${X.moss.height}`:"0x0",taggedCounts:{woodGrain:h,bark:p,moss:u}},pcssSoftShadows:{active:I.active&&m>0&&v>0,shadowChunkPatched:I.shadowChunkPatched,blockerSamples:I.blockerSamples,pcfSamples:I.pcfSamples,railingCount:m,deckCount:v},ambientOcclusion:{active:!!(F&&F.ssao.active&&g>0),ssaoEnabled:F?F.ssao.active:!1,aoMapMaterialCount:g,excludesSpritesPointsReflectors:F?F.ssao.excludesSpritesPointsReflectors:!1},planarReflection:{active:_>0&&M===_,reflectorCount:_,validRenderTargets:M},flowMap:{active:x,flowUniformsPresent:x,time:+C.toFixed(3),currentTime:+C.toFixed(3),flowSpeed:+y.toFixed(3)},particleSystem:{active:T>0&&A>=400&&b,systemCount:T,totalParticles:A,spriteReady:b},volumetricLighting:{active:!!(F&&F.volumetricPass.active&&S>0),volumetricPassEnabled:F?F.volumetricPass.active:!1,coneCount:S,camDotSun:F?F.volumetricPass.camDotSun:0},bloom:{active:!!(F&&F.bloom.active&&F.bloom.threshold>=1.05&&F.halfFloatHDR&&P>=10),threshold:F?F.bloom.threshold:0,strength:F?F.bloom.strength:0,radius:F?F.bloom.radius:0,halfFloatHDR:F?F.halfFloatHDR:!1,hdrLanternCount:P,minEmissiveIntensity:P>0?L:0}}},animate(){if(this._animFrameId=requestAnimationFrame(()=>this.animate()),!this.isReady)return;this._frameCounter++;const n=this.clock.getDelta(),t=Math.min(n,.05),e=Math.min(n,.5),i=wt.state;St.step(t,i.isPlaying);const a=St.data;(this._frameCounter===1||!this.isSoftwareRenderer&&i.isPlaying&&this._frameCounter%4===0)&&(this.renderer.shadowMap.needsUpdate=!0);const s=i.exploded?1:0;if(Math.abs(i.explodeProgress-s)>.001&&(i.explodeProgress+=(s-i.explodeProgress)*Math.min(1,t*5.5),this._applyExplodeOffsets(i.explodeProgress)),this.activeSceneData){const d=a.powerFraction,h=i.isPlaying,p=this.activeSceneData._dyn;if(h)for(const _ of fe.animatedNormals)_.offset.x=(_.offset.x+t*.028)%1,_.offset.y=(_.offset.y+t*.019)%1;if(this.activeSceneData.reflectors){const _=.18+.52*(a.coolingFlowM3S/48),M=.25+.45*(a.coolingFlowM3S/48);for(const x of this.activeSceneData.reflectors)x.update(h?t:0,_,M)}if(this.activeSceneData.particleSystems){const _=Math.max(.15,a.coolingFlowM3S/48),M=this.renderer?this.renderer.getPixelRatio():1;for(const x of this.activeSceneData.particleSystems)x.material&&x.material.uniforms&&(h&&(x.material.uniforms.uTime.value+=t),x.material.uniforms.uFlowStrength.value=_,x.material.uniforms.uPixelRatio.value=M)}if(this.activeSceneData.siteUpgrade&&this.activeSceneData.siteUpgrade.volumetricCones&&h)for(const _ of this.activeSceneData.siteUpgrade.volumetricCones)_.material&&_.material.uniforms&&_.material.uniforms.uTime&&(_.material.uniforms.uTime.value+=t);if(i.flowVisible)for(const _ of this.activeSceneData.flows){const M=_.loopId===1?a.loop1FlowPct/100:_.loopId===2?a.loop2FlowPct/100:a.primaryFlowKgS/17500;if(h){let x=1;_.circuit==="primary"?x=Math.max(.08,M):_.circuit==="secondary"?x=a.scramActive?.05:d*(a.gridBreakerClosed?1:.25):_.circuit==="cooling"&&(x=Math.max(.25,a.heatRejectedMW/2050)),_.phase=(_.phase+t*_.speed*x)%1}for(const x of _.particles){const C=(x.offset+_.phase)%1;_.curve.getPointAt(C,this._tmpPos),_.curve.getTangentAt(C,this._tmpTan),x.mesh.position.copy(this._tmpPos),this._tmpLook.copy(this._tmpPos).add(this._tmpTan),x.mesh.lookAt(this._tmpLook);const y=_.circuit==="primary"&&M<.05||_.circuit==="secondary"&&a.steamFlowKgS<40;x.mesh.scale.setScalar(y?.001:1)}}if(h){const _=a.turbineRpm/1500*6.5;for(const M of p.turbines)M.rotation[M.userData.spinAxis]+=t*_;for(const M of p.pumps){const x=M.userData.pumpId===2?a.rcp2Rpm:a.rcp1Rpm;M.rotation[M.userData.spinAxis]+=t*(x/1485)*6}}const u=Math.max(0,Math.min(1,1-a.controlRodInsertionPct/100)),m=a.scramActive?14:4.2;for(const _ of p.rods){const M=_.userData.rodMinY+(_.userData.rodMaxY-_.userData.rodMinY)*u;_.position.y+=(M-_.position.y)*Math.min(1,t*m)}const v=Math.max(.28,Math.min(1.25,a.pzrLevelPct/58));for(const _ of p.pzrWaters)_.scale.y+=(v-_.scale.y)*Math.min(1,t*3);const g=Math.max(.02,a.neutronFluxPct/100);for(const _ of p.coreGlows)_.material.uniforms?(_.material.uniforms.uTime.value=a.simTime,_.material.uniforms.uPower.value=g):(_.material.emissiveIntensity=.1+.88*g,_.material.opacity=.22+.58*g);for(const _ of p.coreLights)_.intensity=.12+1.18*g;const f=a.pzrHeaterKw/1800;for(const _ of p.heaters)_.material.emissiveIntensity=.12+1.35*f;for(const _ of this.activeSceneData.animatables)if(_.type==="polarCrane"&&h)_.obj.rotation.y+=t*_.speed;else if(_.type==="bridgeCrane"&&h)_.obj.position.x=_.baseX+Math.sin(a.simTime*_.speed)*_.span;else if(_.type==="plume"){const M=.2+.8*Math.min(1.15,a.heatRejectedMW/2050);for(const x of _.puffs){h&&(x.phase=(x.phase+t*_.speed*M)%1,x.mat.rotation+=t*x.rotSpeed);const C=x.phase,y=1+C*2.15;x.mesh.position.set(Math.cos(x.angle)*x.radial*y+C*5.8*x.driftX,_.originY+C*_.height*M,Math.sin(x.angle)*x.radial*y+C*2.8*x.driftZ);const T=x.baseScale*(.58+C*2)*M;x.mesh.scale.set(T*1.18,T*.84,T),x.mat.opacity=Math.sin(C*Math.PI)*.82*M}}}this.controls.update(e)&&this.renderer&&(this.renderer.shadowMap.needsUpdate=!0),this.skyDome&&this.skyDome.position.copy(this.camera.position),this.postprocessing?this.postprocessing.render(t,this._sunDir):this.renderer.render(this.scene,this.camera);const o=this.renderer.domElement.clientWidth,l=this.renderer.domElement.clientHeight;un.update(this.camera,o,l,i,a);const c=performance.now();this.callbacks.onTickTelemetry&&c-this.lastTelemetryAt>=180&&(this.lastTelemetryAt=c,this.callbacks.onTickTelemetry(a))},dispose(){var n,t,e,i,a,s,r;this.isReady=!1,this._animFrameId!==null&&(cancelAnimationFrame(this._animFrameId),this._animFrameId=null),this._onResizeBound&&(window.removeEventListener("resize",this._onResizeBound),this._onResizeBound=null),this._resizeObserver&&(this._resizeObserver.disconnect(),this._resizeObserver=null),this.clearHighlight();for(const o of this.sceneCache.values()){if(o.reflectors)for(const l of o.reflectors)(n=l.dispose)==null||n.call(l);(t=o.group)==null||t.traverse(l=>{var c,d,h,p;(d=(c=l.geometry)==null?void 0:c.dispose)==null||d.call(c),l.material&&(Array.isArray(l.material)?l.material.forEach(u=>{var m;return(m=u.dispose)==null?void 0:m.call(u)}):(p=(h=l.material).dispose)==null||p.call(h))})}this.sceneCache.clear(),this.activeSceneData=null;for(const o of fe.textures)(e=o.dispose)==null||e.call(o);fe.textures=[],fe.cache={},(i=this.postprocessing)==null||i.dispose(),this.postprocessing=null,(a=this.envRT)==null||a.dispose(),this.envRT=null,this.skyDome&&((s=this.skyDome.geometry)==null||s.dispose(),(r=this.skyDome.material)==null||r.dispose(),this.skyDome=null),this.renderer&&(this.renderer.dispose(),this.renderer.domElement&&this.renderer.domElement.parentElement&&this.renderer.domElement.parentElement.removeChild(this.renderer.domElement),this.renderer=null)}};function Ge(n,t=14){const e=`width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`;switch(n){case"atom":return`<svg ${e}><circle cx="12" cy="12" r="2"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(30 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(-30 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(90 12 12)"/></svg>`;case"cube":return`<svg ${e}><path d="M12 2 3 7v10l9 5 9-5V7l-9-5z"/><path d="M3 7l9 5 9-5"/><path d="M12 12v10"/></svg>`;case"schema":return`<svg ${e}><rect x="3" y="4" width="6" height="6" rx="1"/><rect x="15" y="4" width="6" height="6" rx="1"/><rect x="9" y="14" width="6" height="6" rx="1"/><path d="M9 7h6M6 10v7h3M18 10v7h-3"/></svg>`;case"sliders":return`<svg ${e}><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/></svg>`;case"chart":return`<svg ${e}><path d="M3 3v18h18"/><path d="m7 14 4-4 4 3 5-6"/></svg>`;case"cutaway":return`<svg ${e}><path d="M12 3a9 9 0 1 0 9 9h-9V3z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15V3.5z"/></svg>`;case"explode":return`<svg ${e}><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3"/></svg>`;case"flow":return`<svg ${e}><path d="M3 8c3-3 6 3 9 0s6 3 9 0"/><path d="M3 16c3-3 6 3 9 0s6 3 9 0"/></svg>`;case"tag":return`<svg ${e}><path d="M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1.3" fill="currentColor"/></svg>`;case"reset":return`<svg ${e}><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>`;case"play":return`<svg ${e}><polygon points="6 4 20 12 6 20 6 4" fill="currentColor"/></svg>`;case"pause":return`<svg ${e}><rect x="6" y="4" width="4" height="16" fill="currentColor"/><rect x="14" y="4" width="4" height="16" fill="currentColor"/></svg>`;case"chevron-left":return`<svg ${e}><path d="m15 18-6-6 6-6"/></svg>`;case"chevron-right":return`<svg ${e}><path d="m9 18 6-6-6-6"/></svg>`;case"close":return`<svg ${e}><path d="M18 6 6 18M6 6l12 12"/></svg>`;case"layers":return`<svg ${e}><path d="m12 2 9 5-9 5-9-5 9-5z"/><path d="m3 12 9 5 9-5"/><path d="m3 17 9 5 9-5"/></svg>`;default:return`<svg ${e}><circle cx="12" cy="12" r="8"/></svg>`}}const Lg={mount(){const n=document.getElementById("app");if(!n)return null;n.querySelectorAll('[data-mcr-shell="true"]').forEach(r=>r.remove());const t=Object.values(St.alarms).map(r=>`<div id="${r.id}" class="alm-tile" title="${r.label}" data-alm-tag="${r.tag}">${r.code}</div>`).join(""),e=Rs.map(r=>`
      <button type="button" class="mcr-scene-item${r.id==="plant"?" active":""}" data-scene-id="${r.id}" title="${r.name} (${r.code})">
        <span>${r.shortName}</span>
      </button>
    `).join(""),i=vi.map(r=>`
      <button type="button" class="mcr-preset-btn${r.id==="iso"?" active":""}" data-preset-id="${r.id}" title="${r.name}">
        ${r.name.replace(" View","")}
      </button>
    `).join(""),a=Object.entries(Aa).map(([,r])=>`
      <div class="mcr-legend-chip">
        <span class="mcr-legend-dot" style="background:${r.hex}"></span>
        <span>${r.label}</span>
      </div>
    `).join(""),s=`
      <!-- Top Control Room Bar -->
      <header id="mcr-topbar" class="mcr-topbar" data-hud-obstacle="true" data-mcr-shell="true">
        <div class="mcr-topbar-row1">
          <div class="mcr-brand-group">
            <div class="mcr-unit-badge">
              ${Ge("atom",14)}
              <span>UNIT-1 PWR-1050 MCR</span>
            </div>
            <div id="mcr-mode-pill" class="mcr-mode-pill">
              <span id="mcr-mode-dot" class="mcr-mode-dot"></span>
              <span id="mcr-mode-text">MODE 1 • POWER OP</span>
            </div>
            <div id="mcr-sim-clock" class="mcr-clock-pill" title="Simulation Elapsed Time">T+00:00.0</div>
          </div>

          <nav class="mcr-ws-tabs" aria-label="Control Room Workspaces">
            <button type="button" class="mcr-ws-tab active" data-ws-mode="3d" id="tab-ws-3d">
              ${Ge("cube",13)}
              <span>3D Control View</span>
              <span class="mcr-ws-key">1</span>
            </button>
            <button type="button" class="mcr-ws-tab" data-ws-mode="scada" id="tab-ws-scada">
              ${Ge("schema",13)}
              <span>SCADA P&amp;ID</span>
              <span class="mcr-ws-key">2</span>
            </button>
            <button type="button" class="mcr-ws-tab" data-ws-mode="hmi" id="tab-ws-hmi">
              ${Ge("sliders",13)}
              <span>HMI Console</span>
              <span class="mcr-ws-key">3</span>
            </button>
            <button type="button" class="mcr-ws-tab" data-ws-mode="analytics" id="tab-ws-analytics">
              ${Ge("chart",13)}
              <span>Analytics &amp; KPIs</span>
              <span class="mcr-ws-key">4</span>
            </button>
          </nav>

          <div id="selected-equipment-readout" class="mcr-selected-readout" aria-live="polite">
            <span id="selected-eq-dot" class="mcr-selected-dot"></span>
            <span id="selected-eq-text" class="mcr-selected-text">SELECTED: None</span>
            <button type="button" id="btn-clear-selected" class="mcr-selected-clear hidden" title="Clear Selection" aria-label="Clear selected equipment">
              ${Ge("close",10)}
            </button>
          </div>
        </div>

        <div class="mcr-topbar-row2">
          <div class="mcr-annunciator-group mcr-scroll">
            <div class="mcr-annunciator-strip" aria-label="ISA-18.1 Annunciator Strip">
              ${t}
            </div>
            <button type="button" id="btn-ack-alarms" class="mcr-btn" title="Acknowledge Active Alarms (A)">
              ACK ALM
            </button>
          </div>

          <div id="mcr-3d-toolbar" class="mcr-3d-toolbar">
            <button type="button" id="btn-cutaway" class="mcr-btn active" title="Toggle Cutaway View (C)" aria-pressed="true">
              ${Ge("cutaway",12)}
              <span>Cutaway (C)</span>
            </button>
            <button type="button" id="btn-explode" class="mcr-btn" title="Toggle Exploded View (E)" aria-pressed="false">
              ${Ge("explode",12)}
              <span>Explode (E)</span>
            </button>
            <button type="button" id="btn-flow" class="mcr-btn active" title="Toggle Flow Particles" aria-pressed="true">
              ${Ge("flow",12)}
              <span>Flow</span>
            </button>
            <button type="button" id="btn-toggle-labels" class="mcr-btn active" title="Toggle 3D Callout Labels (L)" aria-pressed="true">
              ${Ge("tag",12)}
              <span id="label-toggle-text">Labels: ON</span>
            </button>
            <select id="label-filter" class="mcr-select" aria-label="Filter 3D equipment labels">
              <option value="all">Labels: All</option>
              <option value="primary">Primary Loop</option>
              <option value="secondary">Secondary</option>
              <option value="cooling">Cooling Sink</option>
              <option value="safety">Safety &amp; Aux</option>
            </select>
            <button type="button" id="btn-reset-camera" class="mcr-btn" title="Reset Camera (Home)">
              ${Ge("reset",12)}
              <span>Reset Camera</span>
            </button>
          </div>
        </div>
      </header>

      <!-- Left Scene & Process Inspection Rail -->
      <aside id="mcr-left-rail" class="mcr-left-rail" data-hud-obstacle="true" data-mcr-shell="true" aria-label="Scene and Camera Inspection">
        <div class="mcr-rail-header">
          <span class="mcr-rail-title">Plant Inspection</span>
          <button type="button" id="btn-toggle-rail" class="mcr-rail-toggle" title="Collapse/Expand Rail" aria-label="Toggle inspection rail">
            ${Ge("chevron-left",12)}
          </button>
        </div>
        <div class="mcr-rail-body mcr-scroll">
          <div>
            <div class="mcr-rail-section-label">12 Plant Scenes</div>
            <div id="mcr-scene-list" class="mcr-scene-list">
              ${e}
            </div>
          </div>
          <div>
            <div class="mcr-rail-section-label">8 Camera Presets</div>
            <div id="mcr-preset-grid" class="mcr-preset-grid">
              ${i}
            </div>
          </div>
        </div>
      </aside>

      <!-- Bottom Control Room Telemetry & Quick-Control Bar -->
      <footer id="mcr-bottom-bar" class="mcr-bottom-bar" data-hud-obstacle="true" data-mcr-shell="true">
        <div class="mcr-telemetry-strip mcr-scroll">
          <div class="mcr-telem-item">
            <span class="mcr-telem-label">Thermal</span>
            <span id="stat-thermal" class="mcr-telem-val">3100 MWth</span>
          </div>
          <div class="mcr-telem-item">
            <span class="mcr-telem-label">Net Elec</span>
            <span id="stat-mwe" class="mcr-telem-val" style="color:#34d399">1002.0 MWe</span>
          </div>
          <div class="mcr-telem-item">
            <span class="mcr-telem-label">RCS Press</span>
            <span id="stat-primary" class="mcr-telem-val">15.50 MPa</span>
          </div>
          <div class="mcr-telem-item">
            <span class="mcr-telem-label">Thot / Tcold</span>
            <span id="stat-temps" class="mcr-telem-val">326.0 / 292.0°C</span>
          </div>
          <div class="mcr-telem-item">
            <span class="mcr-telem-label">Subcool</span>
            <span id="stat-subcool" class="mcr-telem-val">18.8 °C</span>
          </div>
          <div class="mcr-telem-item">
            <span class="mcr-telem-label">Turbine</span>
            <span id="stat-rpm" class="mcr-telem-val">1500 RPM</span>
          </div>
          <div class="mcr-telem-item">
            <span class="mcr-telem-label">Condenser</span>
            <span id="stat-cond" class="mcr-telem-val">5.0 kPa</span>
          </div>
          <div class="mcr-telem-item">
            <span class="mcr-telem-label">Outfall</span>
            <span id="stat-outfall" class="mcr-telem-val">32.0 °C</span>
          </div>
          <div class="mcr-telem-item">
            <span class="mcr-telem-label">Cnmt</span>
            <span id="stat-cnmt" class="mcr-telem-val">101.3 kPa</span>
          </div>
        </div>

        <div class="mcr-quick-controls">
          <div class="mcr-power-control">
            <span class="mcr-telem-label">Demand</span>
            <input type="range" id="quick-power-slider" class="mcr-slider" min="0" max="100" value="100" style="width:76px" aria-label="Plant Load Demand Percent" />
            <span id="quick-power-val" class="mcr-telem-val" style="min-width:34px;text-align:right">100%</span>
          </div>
          <button type="button" id="btn-play-pause" class="mcr-btn active" title="Play/Pause Simulation (Space)">
            <span id="icon-play-pause">${Ge("pause",11)}</span>
            <span id="label-play-pause">Pause</span>
          </button>
          <button type="button" id="btn-quick-100" class="mcr-btn success" title="Restore 100% Base-Load">100%</button>
          <button type="button" id="btn-quick-scram" class="mcr-btn danger" title="Manual Reactor SCRAM">SCRAM</button>
          <button type="button" id="btn-legend" class="mcr-btn" title="Toggle Circuit Color Legend">
            ${Ge("layers",11)}
            <span>Legend</span>
          </button>
        </div>
      </footer>

      <div id="circuit-legend" class="mcr-legend-popover hidden" data-hud-obstacle="true" data-mcr-shell="true">
        ${a}
      </div>

      <!-- Full-Workspace Overlay Container (SCADA P&ID / HMI Console / Analytics & KPIs) -->
      <main id="mcr-workspaces" class="mcr-workspaces mcr-scroll hidden" data-mcr-shell="true">
        <section id="workspace-scada" class="hidden" aria-label="SCADA P&amp;ID Workspace"></section>
        <section id="workspace-hmi" class="hidden" aria-label="HMI Operator Console Workspace"></section>
        <section id="workspace-analytics" class="hidden" aria-label="Plant Analytics and KPIs Workspace"></section>
      </main>

      <div id="toast-container" class="mcr-toast-stack" data-mcr-shell="true" aria-live="polite"></div>
    `;return n.insertAdjacentHTML("beforeend",s),{scadaEl:document.getElementById("workspace-scada"),hmiEl:document.getElementById("workspace-hmi"),analyticsEl:document.getElementById("workspace-analytics")}}},vc={container:null,onSelectComponent:null,mount(n,t){n&&(this.container=n,this.onSelectComponent=t,n.innerHTML=`
      <div class="mcr-pane-header">
        <div class="mcr-pane-title">
          <span>FULL-PLANT SCADA P&amp;ID MIMIC</span>
          <span id="pid-mode-badge" class="status-badge ok">MODE 1 • POWER OP</span>
        </div>
        <div style="font-family:var(--font-mono);font-size:10px;color:var(--mcr-muted)">
          Click any P&amp;ID equipment block to highlight in 3D &amp; inspect inline readout (No popups)
        </div>
      </div>

      <div class="scada-svg-wrap">
        <svg id="scada-pid-svg" class="scada-svg" viewBox="0 0 1200 500" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Full-Plant PWR SCADA Process and Instrumentation Diagram">
          <defs>
            <marker id="arr-hot" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0,1 L8,5 L0,9 z" fill="#ef4444" />
            </marker>
            <marker id="arr-cold" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0,1 L8,5 L0,9 z" fill="#3b82f6" />
            </marker>
            <marker id="arr-stm" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0,1 L8,5 L0,9 z" fill="#f59e0b" />
            </marker>
            <marker id="arr-cw" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0,1 L8,5 L0,9 z" fill="#06b6d4" />
            </marker>
          </defs>

          <!-- Island 1: Primary Containment (NSSS) -->
          <rect x="10" y="14" width="380" height="330" rx="10" fill="rgba(15,23,42,0.55)" stroke="#334155" stroke-width="1.5" stroke-dasharray="7 4" />
          <text x="22" y="32" fill="#94a3b8" font-family="monospace" font-size="10.5" font-weight="700">ISLAND 1: PRIMARY CONTAINMENT (NSSS)</text>

          <!-- Island 2: Turbine & Feedwater -->
          <rect x="404" y="14" width="440" height="330" rx="10" fill="rgba(15,23,42,0.55)" stroke="#334155" stroke-width="1.5" />
          <text x="416" y="32" fill="#94a3b8" font-family="monospace" font-size="10.5" font-weight="700">ISLAND 2: TURBINE, MSR &amp; FEEDWATER</text>

          <!-- Island 3: Cooling Tower & Outfall Sink -->
          <rect x="858" y="14" width="332" height="330" rx="10" fill="rgba(15,23,42,0.55)" stroke="#334155" stroke-width="1.5" />
          <text x="870" y="32" fill="#94a3b8" font-family="monospace" font-size="10.5" font-weight="700">ISLAND 3: COOLING TOWER &amp; OUTFALL</text>

          <!-- Island 4: Safety, Auxiliary & 400kV Grid -->
          <rect x="10" y="356" width="1180" height="132" rx="10" fill="rgba(15,23,42,0.65)" stroke="#334155" stroke-width="1.5" />
          <text x="22" y="374" fill="#94a3b8" font-family="monospace" font-size="10.5" font-weight="700">ISLAND 4: CONTAINMENT SAFETY, AUXILIARY (CVCS/SFP/EDG) &amp; 400 kV SWITCHYARD</text>

          <!-- PRIMARY PIPING -->
          <!-- Hot Leg to SG-1 & SG-2 -->
          <path d="M135,142 L135,105 L210,105" fill="none" stroke="#dc2626" stroke-width="5" />
          <path id="pid-flow-hot1" class="pid-flow" d="M135,142 L135,105 L210,105" fill="none" stroke="#fca5a5" stroke-width="2.5" marker-end="url(#arr-hot)" />
          <path d="M135,230 L135,258 L210,258" fill="none" stroke="#dc2626" stroke-width="5" />
          <path id="pid-flow-hot2" class="pid-flow" d="M135,230 L135,258 L210,258" fill="none" stroke="#fca5a5" stroke-width="2.5" marker-end="url(#arr-hot)" />

          <!-- Surge Line to Pressurizer -->
          <path d="M170,105 L170,78 L286,78" fill="none" stroke="#f97316" stroke-width="3" />

          <!-- Cold Leg from SG-1/SG-2 via RCP-1/RCP-2 back to RPV -->
          <path d="M238,148 L238,162 L292,162 L292,188 L158,188" fill="none" stroke="#2563eb" stroke-width="4.5" />
          <path id="pid-flow-cold1" class="pid-flow" d="M238,148 L238,162 L292,162 L292,188 L158,188" fill="none" stroke="#93c5fd" stroke-width="2.2" marker-end="url(#arr-cold)" />
          <path d="M238,302 L238,318 L292,318 L292,202 L158,202" fill="none" stroke="#2563eb" stroke-width="4.5" />
          <path id="pid-flow-cold2" class="pid-flow" d="M238,302 L238,318 L292,318 L292,202 L158,202" fill="none" stroke="#93c5fd" stroke-width="2.2" marker-end="url(#arr-cold)" />

          <!-- SECONDARY PIPING -->
          <!-- Main Steam Header SG-1/SG-2 -> MSR/Turbine -->
          <path d="M266,95 L370,95 L370,122 L438,122" fill="none" stroke="#d97706" stroke-width="5" />
          <path id="pid-flow-steam1" class="pid-flow" d="M266,95 L370,95 L370,122 L438,122" fill="none" stroke="#fde68a" stroke-width="2.4" marker-end="url(#arr-stm)" />
          <path d="M266,252 L370,252 L370,122" fill="none" stroke="#d97706" stroke-width="4.5" />
          <path id="pid-flow-steam2" class="pid-flow" d="M266,252 L370,252 L370,122" fill="none" stroke="#fde68a" stroke-width="2.2" />

          <!-- HP Turbine -> MSR -> LP Turbine -->
          <path d="M510,122 L538,122 L538,76 L562,76" fill="none" stroke="#d97706" stroke-width="4" />
          <path d="M642,76 L666,76 L666,122 L682,122" fill="none" stroke="#f59e0b" stroke-width="4" />

          <!-- Exhaust down to Condenser -->
          <path d="M500,148 L500,204" fill="none" stroke="#94a3b8" stroke-width="4" />
          <path d="M635,152 L635,204" fill="none" stroke="#94a3b8" stroke-width="4" />

          <!-- Feedwater Return Condenser -> MFP-1/2 -> SG-1/2 -->
          <path d="M510,275 L435,275 L435,296 L266,296" fill="none" stroke="#0891b2" stroke-width="4.5" />
          <path id="pid-flow-feed" class="pid-flow" d="M510,275 L435,275 L435,296 L266,296" fill="none" stroke="#67e8f9" stroke-width="2.2" marker-end="url(#arr-cw)" />

          <!-- COOLING WATER LOOP -->
          <!-- Condenser Warm Outfall -> Cooling Tower -->
          <path d="M695,232 L898,232 L898,176" fill="none" stroke="#0284c7" stroke-width="5" />
          <path id="pid-flow-cw-out" class="pid-flow" d="M695,232 L898,232 L898,176" fill="none" stroke="#7dd3fc" stroke-width="2.4" marker-end="url(#arr-cw)" />
          <!-- Cooling Basin Cold Return -> CWP -> Condenser -->
          <path d="M970,295 L872,295 L872,272 L695,272" fill="none" stroke="#0369a1" stroke-width="5" />
          <path id="pid-flow-cw-in" class="pid-flow" d="M970,295 L872,295 L872,272 L695,272" fill="none" stroke="#38bdf8" stroke-width="2.4" marker-end="url(#arr-cw)" />

          <!-- EQUIPMENT NODES (Click to highlight in 3D) -->
          <!-- RPV -->
          <g class="pid-comp" data-comp="reactor">
            <rect x="64" y="138" width="94" height="96" rx="16" fill="#0f172a" stroke="#ef4444" stroke-width="2.2" />
            <rect id="pid-core-glow" x="76" y="176" width="70" height="44" rx="5" fill="#f97316" fill-opacity="0.55" />
            <rect x="92" y="142" width="38" height="44" fill="none" stroke="#38bdf8" stroke-width="1" />
            <rect id="pid-rod-bar" x="96" y="144" width="30" height="8" fill="#38bdf8" />
            <text x="111" y="166" text-anchor="middle" fill="#f8fafc" font-family="monospace" font-size="11" font-weight="700">RPV CORE</text>
            <text id="pid-ni41" x="111" y="210" text-anchor="middle" fill="#ffffff" font-family="monospace" font-size="10.5" font-weight="700">100.0%</text>
            <text id="pid-ti401" x="48" y="114" fill="#fca5a5" font-family="monospace" font-size="9.5" font-weight="700">TH: 326.0°C</text>
            <text id="pid-ti402" x="48" y="250" fill="#93c5fd" font-family="monospace" font-size="9.5" font-weight="700">TC: 292.0°C</text>
          </g>

          <!-- Pressurizer -->
          <g class="pid-comp" data-comp="pressurizer">
            <rect x="286" y="44" width="74" height="88" rx="14" fill="#0f172a" stroke="#f97316" stroke-width="2" />
            <rect id="pid-pzr-lvl-rect" x="292" y="80" width="62" height="46" rx="4" fill="#0284c7" fill-opacity="0.55" />
            <rect id="pid-pzr-htr-ind" x="302" y="121" width="42" height="6" rx="2" fill="#fb923c" />
            <circle id="pid-pzr-spr-ind" cx="323" cy="52" r="4" fill="#38bdf8" />
            <text x="323" y="68" text-anchor="middle" fill="#f8fafc" font-family="monospace" font-size="10" font-weight="700">PZR</text>
            <text id="pid-pi403" x="323" y="96" text-anchor="middle" fill="#fde68a" font-family="monospace" font-size="10" font-weight="700">15.50 MPa</text>
            <text id="pid-li459" x="323" y="111" text-anchor="middle" fill="#e0f2fe" font-family="monospace" font-size="9.5">LVL 58%</text>
          </g>

          <!-- SG-1 & SG-2 -->
          <g class="pid-comp" data-comp="steam-generator">
            <rect x="210" y="74" width="56" height="76" rx="10" fill="#0f172a" stroke="#f59e0b" stroke-width="2" />
            <text x="238" y="98" text-anchor="middle" fill="#fef3c7" font-family="monospace" font-size="10.5" font-weight="700">SG-1</text>
            <text id="pid-sg1-lvl" x="238" y="116" text-anchor="middle" fill="#fde68a" font-family="monospace" font-size="9.5">52.0%</text>
            <text id="pid-pi501" x="238" y="132" text-anchor="middle" fill="#cbd5e1" font-family="monospace" font-size="9">6.80 MPa</text>

            <rect x="210" y="230" width="56" height="76" rx="10" fill="#0f172a" stroke="#f59e0b" stroke-width="2" />
            <text x="238" y="254" text-anchor="middle" fill="#fef3c7" font-family="monospace" font-size="10.5" font-weight="700">SG-2</text>
            <text id="pid-sg2-lvl" x="238" y="272" text-anchor="middle" fill="#fde68a" font-family="monospace" font-size="9.5">52.0%</text>
            <text id="pid-stm-flow" x="238" y="288" text-anchor="middle" fill="#cbd5e1" font-family="monospace" font-size="9">1720 kg/s</text>
          </g>

          <!-- RCP-1 & RCP-2 -->
          <g class="pid-comp" data-comp="rcp">
            <circle id="pid-rcp1-lamp" cx="292" cy="176" r="16" fill="#064e3b" stroke="#34d399" stroke-width="2.2" />
            <text x="292" y="179" text-anchor="middle" fill="#ffffff" font-family="monospace" font-size="9" font-weight="700">RCP1</text>
            <text id="pid-fi411" x="336" y="179" fill="#93c5fd" font-family="monospace" font-size="9">100%</text>

            <circle id="pid-rcp2-lamp" cx="292" cy="316" r="16" fill="#064e3b" stroke="#34d399" stroke-width="2.2" />
            <text x="292" y="319" text-anchor="middle" fill="#ffffff" font-family="monospace" font-size="9" font-weight="700">RCP2</text>
            <text id="pid-fi412" x="336" y="319" fill="#93c5fd" font-family="monospace" font-size="9">100%</text>
          </g>

          <!-- MSR -->
          <g class="pid-comp" data-comp="msr">
            <rect x="562" y="54" width="80" height="44" rx="8" fill="#0f172a" stroke="#f59e0b" stroke-width="1.8" />
            <text x="602" y="72" text-anchor="middle" fill="#fef3c7" font-family="monospace" font-size="10" font-weight="700">TWIN MSR</text>
            <text id="pid-msr-temp" x="602" y="88" text-anchor="middle" fill="#fde68a" font-family="monospace" font-size="9.5">267.0°C</text>
          </g>

          <!-- Steam Turbine (HP & LP) -->
          <g class="pid-comp" data-comp="steam-turbine">
            <polygon points="438,104 510,94 510,150 438,140" fill="#0f172a" stroke="#f59e0b" stroke-width="2" />
            <text x="474" y="120" text-anchor="middle" fill="#fef3c7" font-family="monospace" font-size="10" font-weight="700">HP TURB</text>
            <text id="pid-cv-pct" x="474" y="135" text-anchor="middle" fill="#fde68a" font-family="monospace" font-size="9">CV 100%</text>

            <polygon points="562,102 682,88 682,156 562,142" fill="#0f172a" stroke="#f59e0b" stroke-width="2" />
            <text x="622" y="119" text-anchor="middle" fill="#fef3c7" font-family="monospace" font-size="10.5" font-weight="700">LP TURBINE</text>
            <text id="pid-si601" x="622" y="135" text-anchor="middle" fill="#38bdf8" font-family="monospace" font-size="9.5" font-weight="700">1500 RPM</text>
          </g>

          <!-- Shaft to Generator -->
          <line x1="682" y1="122" x2="722" y2="122" stroke="#94a3b8" stroke-width="4" />

          <!-- Generator -->
          <g class="pid-comp" data-comp="generator">
            <rect x="722" y="90" width="98" height="64" rx="10" fill="#0f172a" stroke="#10b981" stroke-width="2.2" />
            <text x="771" y="112" text-anchor="middle" fill="#d1fae5" font-family="monospace" font-size="10.5" font-weight="700">GENERATOR</text>
            <text id="pid-ei701" x="771" y="128" text-anchor="middle" fill="#34d399" font-family="monospace" font-size="10.5" font-weight="700">1050 MWe</text>
            <text id="pid-gen-hz" x="771" y="143" text-anchor="middle" fill="#94a3b8" font-family="monospace" font-size="9">50.00 Hz</text>
          </g>

          <!-- Surface Condenser & MFP-1/2 (Turbine Hall) -->
          <g class="pid-comp" data-comp="turbine-hall">
            <rect x="510" y="204" width="185" height="86" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="2" />
            <text x="602" y="224" text-anchor="middle" fill="#e0f2fe" font-family="monospace" font-size="10.5" font-weight="700">SURFACE CONDENSER</text>
            <text id="pid-pi801" x="602" y="242" text-anchor="middle" fill="#7dd3fc" font-family="monospace" font-size="10" font-weight="700">5.0 kPa • 33.0°C</text>
            <text id="pid-fw-info" x="602" y="260" text-anchor="middle" fill="#cbd5e1" font-family="monospace" font-size="9.5">FW: 227.0°C • 1720 kg/s</text>
            <text id="pid-mfp-info" x="602" y="276" text-anchor="middle" fill="#34d399" font-family="monospace" font-size="9">MFP-1/2: 4950 / 4950 RPM</text>

            <circle id="pid-mfp1-lamp" cx="435" cy="276" r="13" fill="#064e3b" stroke="#34d399" stroke-width="2" />
            <text x="435" y="279" text-anchor="middle" fill="#ffffff" font-family="monospace" font-size="8.5" font-weight="700">MFP</text>
          </g>

          <!-- Cooling Tower & Outfall Basin -->
          <g class="pid-comp" data-comp="cooling-tower">
            <path d="M930,68 Q955,140 916,216 L1088,216 Q1048,140 1072,68 Z" fill="#0f172a" stroke="#38bdf8" stroke-width="2.2" />
            <rect x="920" y="224" width="164" height="58" rx="6" fill="#082f49" stroke="#0284c7" stroke-width="1.8" />
            <text x="1002" y="106" text-anchor="middle" fill="#e0f2fe" font-family="monospace" font-size="10.5" font-weight="700">COOLING TOWER</text>
            <text id="pid-ti901" x="1002" y="124" text-anchor="middle" fill="#fbbf24" font-family="monospace" font-size="10" font-weight="700">OUTFALL: 32.0°C</text>
            <text id="pid-cw-ret" x="1002" y="140" text-anchor="middle" fill="#7dd3fc" font-family="monospace" font-size="9.5">RETURN: 22.0°C</text>
            <text id="pid-cw-flow" x="1002" y="156" text-anchor="middle" fill="#cbd5e1" font-family="monospace" font-size="9">48.0 m³/s • 2050 MWth</text>
            <text id="pid-basin-lvl" x="1002" y="250" text-anchor="middle" fill="#e0f2fe" font-family="monospace" font-size="10" font-weight="700">BASIN: 82.5%</text>
            <text id="pid-makeup-st" x="1002" y="266" text-anchor="middle" fill="#6ee7b7" font-family="monospace" font-size="9">MAKEUP: OPEN (0.86 m³/s)</text>

            <circle id="pid-cwp1-lamp" cx="928" cy="306" r="14" fill="#064e3b" stroke="#34d399" stroke-width="2" />
            <text x="928" y="309" text-anchor="middle" fill="#ffffff" font-family="monospace" font-size="8.5" font-weight="700">CWP1</text>
            <circle id="pid-cwp2-lamp" cx="972" cy="306" r="14" fill="#064e3b" stroke="#34d399" stroke-width="2" />
            <text x="972" y="309" text-anchor="middle" fill="#ffffff" font-family="monospace" font-size="8.5" font-weight="700">CWP2</text>
          </g>

          <!-- Island 4 Blocks -->
          <!-- Containment & Safety -->
          <g class="pid-comp" data-comp="reactor-building">
            <rect x="24" y="388" width="355" height="86" rx="7" fill="#0f172a" stroke="#e11d48" stroke-width="1.8" />
            <text x="36" y="406" fill="#fda4af" font-family="monospace" font-size="10" font-weight="700">CONTAINMENT, SPRAY &amp; ECCS SAFETY</text>
            <text id="pid-cnmt-pt" x="36" y="425" fill="#f8fafc" font-family="monospace" font-size="10">Press: 101.3 kPa  |  Temp: 28.5°C  |  RH: 44.0%</text>
            <text id="pid-cnmt-rad" x="36" y="443" fill="#cbd5e1" font-family="monospace" font-size="9.5">RMS Rad: 0.002 mSv/h  |  ECCS Accum: 4.20 MPa</text>
            <text id="pid-cnmt-act" x="36" y="461" fill="#6ee7b7" font-family="monospace" font-size="9.5">Spray: AUTO (OFF)  |  Isol: NORMAL  |  RWST: 96.5%</text>
          </g>

          <!-- Auxiliary, CVCS, SFP & EDG -->
          <g class="pid-comp" data-comp="auxiliary">
            <rect x="396" y="388" width="390" height="86" rx="7" fill="#0f172a" stroke="#8b5cf6" stroke-width="1.8" />
            <text x="408" y="406" fill="#c4b5fd" font-family="monospace" font-size="10" font-weight="700">AUXILIARY ISLAND: CVCS, SFP &amp; EMERGENCY DIESELS</text>
            <text id="pid-cvcs-txt" x="408" y="425" fill="#f8fafc" font-family="monospace" font-size="10">CVCS Chg/Let: 5.2 / 5.2 kg/s  |  Boron: 450 ppm  |  VCT: 62%</text>
            <text id="pid-sfp-txt" x="408" y="443" fill="#cbd5e1" font-family="monospace" font-size="9.5">SFP Temp: 31.4°C  |  SFP Lvl: 98.2%  |  SFP Flow: 110 kg/s</text>
            <text id="pid-edg-txt" x="408" y="461" fill="#6ee7b7" font-family="monospace" font-size="9.5">EDG-A: STANDBY  |  EDG-B: STANDBY  |  Aux Load: 48.0 MWe</text>
          </g>

          <!-- Switchyard & 52G Breaker -->
          <g class="pid-comp" data-comp="switchyard">
            <rect x="804" y="388" width="372" height="86" rx="7" fill="#0f172a" stroke="#10b981" stroke-width="1.8" />
            <text x="816" y="406" fill="#6ee7b7" font-family="monospace" font-size="10" font-weight="700">400 kV SWITCHYARD &amp; BREAKER 52G</text>
            <text id="pid-sw-net" x="816" y="425" fill="#f8fafc" font-family="monospace" font-size="10">Net Export: 1002.0 MWe  |  Bus: 400.0 kV  |  1105 MVA</text>
            <text id="pid-sw-bkr" x="816" y="443" fill="#34d399" font-family="monospace" font-size="10" font-weight="700">BREAKER 52G: CLOSED (SYNCHRONIZED)</text>
            <line x1="816" y1="460" x2="875" y2="460" stroke="#10b981" stroke-width="3" />
            <line id="pid-bkr-52g" x1="875" y1="460" x2="915" y2="460" stroke="#10b981" stroke-width="3.5" />
            <line x1="915" y1="460" x2="1156" y2="460" stroke="#10b981" stroke-width="3" />
            <path id="pid-flow-grid" class="pid-flow" d="M920,460 L1156,460" fill="none" stroke="#a7f3d0" stroke-width="2" />
            <text x="1080" y="454" fill="#a7f3d0" font-family="monospace" font-size="9">400 kV GRID</text>
          </g>
        </svg>
      </div>

      <!-- 6-Subsystem Full-Plant Live Tag Matrix -->
      <div class="scada-tag-grid">
        <div class="mcr-card">
          <div class="mcr-card-title"><span>1. Reactor Core &amp; Reactivity</span><span>NSSS</span></div>
          <div class="scada-sub-rows">
            <div class="scada-tag-cell"><span class="scada-tag-k">Thermal Power</span><span id="scada-thmw" class="scada-tag-v">3100 MWth</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Neutron Flux</span><span id="scada-flux" class="scada-tag-v">100.0 %</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Reactivity</span><span id="scada-react" class="scada-tag-v">0.0 pcm</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Reactor Period</span><span id="scada-period" class="scada-tag-v">STABLE</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Rod Bank D</span><span id="scada-rods" class="scada-tag-v">201/228</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Fuel Centerline</span><span id="scada-fuelt" class="scada-tag-v">1185 °C</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Min DNBR</span><span id="scada-dnbr" class="scada-tag-v">2.18</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Subcooling</span><span id="scada-subcool" class="scada-tag-v">18.8 °C</span></div>
          </div>
        </div>

        <div class="mcr-card">
          <div class="mcr-card-title"><span>2. Primary RCS &amp; Pressurizer</span><span>15.5 MPa</span></div>
          <div class="scada-sub-rows">
            <div class="scada-tag-cell"><span class="scada-tag-k">RCS Pressure</span><span id="scada-pprim" class="scada-tag-v">15.50 MPa</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Core ΔT</span><span id="scada-dt" class="scada-tag-v">34.0 °C</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Hot / Cold Leg</span><span id="scada-legs" class="scada-tag-v">326.0 / 292.0°C</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Total RCS Flow</span><span id="scada-rcsflow" class="scada-tag-v">17500 kg/s</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">RCP-1 / RCP-2</span><span id="scada-rcps" class="scada-tag-v">1485 / 1485</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">PZR Level</span><span id="scada-pzrlvl" class="scada-tag-v">58.0 %</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">PZR Heaters</span><span id="scada-pzrhtr" class="scada-tag-v">240 kW</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">PZR Spray</span><span id="scada-pzrspr" class="scada-tag-v">8 %</span></div>
          </div>
        </div>

        <div class="mcr-card">
          <div class="mcr-card-title"><span>3. Secondary Turbine &amp; Feed</span><span>RANKINE</span></div>
          <div class="scada-sub-rows">
            <div class="scada-tag-cell"><span class="scada-tag-k">Steam Press</span><span id="scada-pstm" class="scada-tag-v">6.80 MPa</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Steam Flow</span><span id="scada-stmflow" class="scada-tag-v">1720 kg/s</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">SG-1 / SG-2 Lvl</span><span id="scada-sglvl" class="scada-tag-v">52.0 / 52.0%</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">MSR Reheat</span><span id="scada-msr" class="scada-tag-v">267.0 °C</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Turbine Speed</span><span id="scada-trpm" class="scada-tag-v">1500 RPM</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Condenser Vac</span><span id="scada-cond" class="scada-tag-v">5.0 kPa</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Feedwater Flow</span><span id="scada-fwflow" class="scada-tag-v">1720 kg/s</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">MFP-1 / MFP-2</span><span id="scada-mfps" class="scada-tag-v">4950 / 4950</span></div>
          </div>
        </div>

        <div class="mcr-card">
          <div class="mcr-card-title"><span>4. Cooling Tower &amp; Outfall</span><span>TERTIARY</span></div>
          <div class="scada-sub-rows">
            <div class="scada-tag-cell"><span class="scada-tag-k">Outfall Temp</span><span id="scada-cwout" class="scada-tag-v">32.0 °C</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Return Temp</span><span id="scada-cwin" class="scada-tag-v">22.0 °C</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Circ Flow</span><span id="scada-cwflow" class="scada-tag-v">48.0 m³/s</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Heat Rejected</span><span id="scada-qrej" class="scada-tag-v">2050 MWth</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Basin Level</span><span id="scada-basin" class="scada-tag-v">82.5 %</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Approach / Range</span><span id="scada-appr" class="scada-tag-v">4.2 / 10.0°C</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Evap / Makeup</span><span id="scada-evap" class="scada-tag-v">0.86 / 0.86</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">CWP-1 / CWP-2</span><span id="scada-cwps" class="scada-tag-v">ON / ON</span></div>
          </div>
        </div>

        <div class="mcr-card">
          <div class="mcr-card-title"><span>5. Containment &amp; Safety</span><span>BARRIER</span></div>
          <div class="scada-sub-rows">
            <div class="scada-tag-cell"><span class="scada-tag-k">Cnmt Pressure</span><span id="scada-cnmtp" class="scada-tag-v">101.3 kPa</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Cnmt Temp</span><span id="scada-cnmtt" class="scada-tag-v">28.5 °C</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Cnmt Humidity</span><span id="scada-cnmtrh" class="scada-tag-v">44.0 %</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Area Radiation</span><span id="scada-rad" class="scada-tag-v">0.002 mSv/h</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Cnmt Spray</span><span id="scada-spray" class="scada-tag-v">AUTO (OFF)</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Isolation</span><span id="scada-iso" class="scada-tag-v">NORMAL</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">ECCS Accum</span><span id="scada-eccs" class="scada-tag-v">4.20 MPa</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">RWST Level</span><span id="scada-rwst" class="scada-tag-v">96.5 %</span></div>
          </div>
        </div>

        <div class="mcr-card">
          <div class="mcr-card-title"><span>6. Auxiliary, CVCS &amp; Grid</span><span>400 kV</span></div>
          <div class="scada-sub-rows">
            <div class="scada-tag-cell"><span class="scada-tag-k">RCS Boron</span><span id="scada-boron" class="scada-tag-v">450 ppm</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Chg / Letdown</span><span id="scada-cvcs" class="scada-tag-v">5.2 / 5.2 kg/s</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">SFP Temp / Lvl</span><span id="scada-sfp" class="scada-tag-v">31.4°C / 98.2%</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">EDG-A / EDG-B</span><span id="scada-edg" class="scada-tag-v">STBY / STBY</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Gross / Net</span><span id="scada-elec" class="scada-tag-v">1050 / 1002 MWe</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Aux Load</span><span id="scada-aux" class="scada-tag-v">48.0 MWe</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">52G / Bus kV</span><span id="scada-grid" class="scada-tag-v">CLOSED / 400.0</span></div>
            <div class="scada-tag-cell"><span class="scada-tag-k">Net Efficiency</span><span id="scada-eff" class="scada-tag-v">32.3 %</span></div>
          </div>
        </div>
      </div>
    `,n.querySelectorAll(".pid-comp[data-comp]").forEach(e=>{e.addEventListener("click",()=>{const i=e.dataset.comp;i&&typeof this.onSelectComponent=="function"&&this.onSelectComponent(i)})}))},update(n){var l,c,d,h,p,u,m,v,g,f,_,M,x,C;if(!this.container||!n)return;const t=document.getElementById("pid-mode-badge");t&&(t.textContent=n.plantMode,t.className=`status-badge ${n.scramActive?"crit":!n.rcp1On||!n.rcp2On||!n.gridBreakerClosed?"warn":"ok"}`);const e=(y,T)=>{const A=document.getElementById(y);A&&A.textContent!==T&&(A.textContent=T)};e("pid-ni41",`${Y(n.neutronFluxPct,1)}%`),e("pid-ti401",`TH: ${Y(n.primaryHotTempC,1,"°C")}`),e("pid-ti402",`TC: ${Y(n.primaryColdTempC,1,"°C")}`),e("pid-pi403",Y(n.primaryPressureMPa,2,"MPa")),e("pid-li459",`LVL ${Math.round(n.pzrLevelPct)}%`),e("pid-sg1-lvl",`${Y(n.sg1LevelPct,1)}%`),e("pid-sg2-lvl",`${Y(n.sg2LevelPct,1)}%`),e("pid-pi501",Y(n.steamPressureMPa,2,"MPa")),e("pid-stm-flow",Y(n.steamFlowKgS,0,"kg/s")),e("pid-fi411",`${n.loop1FlowPct}%`),e("pid-fi412",`${n.loop2FlowPct}%`),e("pid-msr-temp",Y(n.msrReheatTempC,1,"°C")),e("pid-cv-pct",`CV ${n.steamValvePct}%`),e("pid-si601",`${n.turbineRpm} RPM`),e("pid-ei701",`${n.electricalPowerMW} MWe`),e("pid-gen-hz",Y(n.generatorFreqHz,2,"Hz")),e("pid-pi801",`${Y(n.condenserPressureKPa,1,"kPa")} • ${Y(n.condenserTempC,1,"°C")}`),e("pid-fw-info",`FW: ${Y(n.feedwaterTempC,1,"°C")} • ${n.feedwaterFlowKgS} kg/s`),e("pid-mfp-info",`MFP-1/2: ${n.mfp1Rpm} / ${n.mfp2Rpm} RPM`),e("pid-ti901",`OUTFALL: ${Y(n.coolingOutletTempC,1,"°C")}`),e("pid-cw-ret",`RETURN: ${Y(n.coolingInletTempC,1,"°C")}`),e("pid-cw-flow",`${Y(n.coolingFlowM3S,1)} m³/s • ${n.heatRejectedMW} MWth`),e("pid-basin-lvl",`BASIN: ${Y(n.basinLevelPct,1)}%`),e("pid-makeup-st",`MAKEUP: ${n.makeupValveOpen?"OPEN":"CLOSED"} (${Y(n.makeupM3S,2)} m³/s)`),e("pid-cnmt-pt",`Press: ${Y(n.containmentPressureKPa,1,"kPa")}  |  Temp: ${Y(n.containmentTempC,1,"°C")}  |  RH: ${Y(n.containmentHumidityPct,1,"%")}`),e("pid-cnmt-rad",`RMS Rad: ${Y(n.containmentRadMSvH,3,"mSv/h")}  |  ECCS Accum: ${Y(n.eccsAccumMPa,2,"MPa")}`),e("pid-cnmt-act",`Spray: ${n.containmentSprayMode} (${n.containmentSprayOn?"ON":"OFF"})  |  Isol: ${n.containmentIsolated?"ISOLATED":"NORMAL"}  |  RWST: ${Y(n.rwstLevelPct,1,"%")}`),e("pid-cvcs-txt",`CVCS Chg/Let: ${Y(n.chargingFlowKgS,1)} / ${Y(n.letdownFlowKgS,1)} kg/s  |  Boron: ${n.boronPpm} ppm  |  VCT: ${Y(n.vctLevelPct,0)}%`),e("pid-sfp-txt",`SFP Temp: ${Y(n.sfpTempC,1,"°C")}  |  SFP Lvl: ${Y(n.sfpLevelPct,1,"%")}  |  SFP Flow: ${Y(n.sfpFlowKgS,0,"kg/s")}`),e("pid-edg-txt",`EDG-A: ${n.edgAStatus}  |  EDG-B: ${n.edgBStatus}  |  Aux Load: ${Y(n.auxLoadMW,1,"MWe")}`),e("pid-sw-net",`Net Export: ${Y(n.netElectricalMW,1,"MWe")}  |  Bus: ${Y(n.gridVoltageKV,1,"kV")}  |  ${n.genMVA} MVA`),e("pid-sw-bkr",`BREAKER 52G: ${n.gridBreakerClosed?"CLOSED (SYNCHRONIZED)":"OPEN (ISOLATED)"}`);const i=Math.max(4,Math.min(40,n.controlRodInsertionPct/100*40));(l=document.getElementById("pid-rod-bar"))==null||l.setAttribute("height",i.toFixed(1)),(c=document.getElementById("pid-core-glow"))==null||c.setAttribute("fill-opacity",Math.max(.08,n.neutronFluxPct/160).toFixed(2));const a=Math.max(10,Math.min(58,n.pzrLevelPct/100*60)),s=document.getElementById("pid-pzr-lvl-rect");s&&(s.setAttribute("y",(124-a).toFixed(1)),s.setAttribute("height",a.toFixed(1))),(d=document.getElementById("pid-pzr-htr-ind"))==null||d.setAttribute("fill",n.pzrHeaterKw>300?"#fb923c":"#475569"),(h=document.getElementById("pid-pzr-spr-ind"))==null||h.setAttribute("fill",n.pzrSprayPct>20?"#38bdf8":"#334155");const r=(y,T)=>{const A=document.getElementById(y);A&&(A.setAttribute("fill",T?"#064e3b":"#450a0a"),A.setAttribute("stroke",T?"#34d399":"#f87171"))};r("pid-rcp1-lamp",n.rcp1On),r("pid-rcp2-lamp",n.rcp2On),r("pid-mfp1-lamp",n.mfp1On||n.mfp2On),r("pid-cwp1-lamp",n.cwp1On),r("pid-cwp2-lamp",n.cwp2On);const o=document.getElementById("pid-bkr-52g");o&&(o.setAttribute("y2",n.gridBreakerClosed?"460":"449"),o.setAttribute("stroke",n.gridBreakerClosed?"#10b981":"#f87171")),(p=document.getElementById("pid-flow-hot1"))==null||p.classList.toggle("stopped",n.loop1FlowPct<10),(u=document.getElementById("pid-flow-cold1"))==null||u.classList.toggle("stopped",n.loop1FlowPct<10),(m=document.getElementById("pid-flow-hot2"))==null||m.classList.toggle("stopped",n.loop2FlowPct<10),(v=document.getElementById("pid-flow-cold2"))==null||v.classList.toggle("stopped",n.loop2FlowPct<10),(g=document.getElementById("pid-flow-steam1"))==null||g.classList.toggle("stopped",n.steamFlowKgS<40),(f=document.getElementById("pid-flow-steam2"))==null||f.classList.toggle("stopped",n.steamFlowKgS<40),(_=document.getElementById("pid-flow-feed"))==null||_.classList.toggle("stopped",n.feedwaterFlowKgS<40),(M=document.getElementById("pid-flow-cw-out"))==null||M.classList.toggle("stopped",n.coolingFlowM3S<5),(x=document.getElementById("pid-flow-cw-in"))==null||x.classList.toggle("stopped",n.coolingFlowM3S<5),(C=document.getElementById("pid-flow-grid"))==null||C.classList.toggle("stopped",!n.gridBreakerClosed||n.electricalPowerMW<5),e("scada-thmw",`${n.thermalPowerMW} MWth`),e("scada-flux",`${Y(n.neutronFluxPct,1)} %`),e("scada-react",`${n.reactivityPcm>=0?"+":""}${Y(n.reactivityPcm,1)} pcm`),e("scada-period",zs(n.reactorPeriodSec)),e("scada-rods",`${Math.round(n.rodBankSteps)}/228`),e("scada-fuelt",Y(n.fuelCenterlineTempC,0,"°C")),e("scada-dnbr",Y(n.dnbrEstimate,2)),e("scada-subcool",Y(n.subcoolingMarginC,1,"°C")),e("scada-pprim",Y(n.primaryPressureMPa,2,"MPa")),e("scada-dt",Y(n.coreDeltaTC,1,"°C")),e("scada-legs",`${Y(n.primaryHotTempC,1)} / ${Y(n.primaryColdTempC,1)}°C`),e("scada-rcsflow",`${n.primaryFlowKgS} kg/s`),e("scada-rcps",`${n.rcp1Rpm} / ${n.rcp2Rpm}`),e("scada-pzrlvl",`${Y(n.pzrLevelPct,1)} %`),e("scada-pzrhtr",`${n.pzrHeaterKw} kW`),e("scada-pzrspr",`${n.pzrSprayPct} %`),e("scada-pstm",Y(n.steamPressureMPa,2,"MPa")),e("scada-stmflow",`${n.steamFlowKgS} kg/s`),e("scada-sglvl",`${Y(n.sg1LevelPct,1)} / ${Y(n.sg2LevelPct,1)}%`),e("scada-msr",Y(n.msrReheatTempC,1,"°C")),e("scada-trpm",`${n.turbineRpm} RPM`),e("scada-cond",Y(n.condenserPressureKPa,1,"kPa")),e("scada-fwflow",`${n.feedwaterFlowKgS} kg/s`),e("scada-mfps",`${n.mfp1Rpm} / ${n.mfp2Rpm}`),e("scada-cwout",Y(n.coolingOutletTempC,1,"°C")),e("scada-cwin",Y(n.coolingInletTempC,1,"°C")),e("scada-cwflow",`${Y(n.coolingFlowM3S,1)} m³/s`),e("scada-qrej",`${n.heatRejectedMW} MWth`),e("scada-basin",`${Y(n.basinLevelPct,1)} %`),e("scada-appr",`${Y(n.towerApproachC,1)} / ${Y(n.towerRangeC,1)}°C`),e("scada-evap",`${Y(n.evaporationM3S,2)} / ${Y(n.makeupM3S,2)}`),e("scada-cwps",`${n.cwp1On?"ON":"OFF"} / ${n.cwp2On?"ON":"OFF"}`),e("scada-cnmtp",Y(n.containmentPressureKPa,1,"kPa")),e("scada-cnmtt",Y(n.containmentTempC,1,"°C")),e("scada-cnmtrh",`${Y(n.containmentHumidityPct,1)} %`),e("scada-rad",Y(n.containmentRadMSvH,3,"mSv/h")),e("scada-spray",`${n.containmentSprayMode} (${n.containmentSprayOn?"ON":"OFF"})`),e("scada-iso",n.containmentIsolated?"ISOLATED":"NORMAL"),e("scada-eccs",Y(n.eccsAccumMPa,2,"MPa")),e("scada-rwst",`${Y(n.rwstLevelPct,1)} %`),e("scada-boron",`${n.boronPpm} ppm`),e("scada-cvcs",`${Y(n.chargingFlowKgS,1)} / ${Y(n.letdownFlowKgS,1)} kg/s`),e("scada-sfp",`${Y(n.sfpTempC,1)}°C / ${Y(n.sfpLevelPct,1)}%`),e("scada-edg",`${n.edgAStatus==="RUNNING"?"RUN":"STBY"} / ${n.edgBStatus==="RUNNING"?"RUN":"STBY"}`),e("scada-elec",`${n.electricalPowerMW} / ${Y(n.netElectricalMW,0)} MWe`),e("scada-aux",Y(n.auxLoadMW,1,"MWe")),e("scada-grid",`${n.gridBreakerClosed?"CLOSED":"OPEN"} / ${Y(n.gridVoltageKV,1)}`),e("scada-eff",`${Y(n.netEfficiencyPct,1)} %`)}},xc={normal:"All 2 RCS loops active; core criticality nominal at 3100 MWth / 1002.0 MWe net.","load-follow":"Grid dispatch maneuver: Auto rod bank stepping in to ramp plant smoothly to 65%.","rcp-trip":"Single RCP-2 pump trip: Loop 2 flywheel coastdown elevates Core ΔT and asserts RCP-2 alarm.","load-reject":"Main Breaker 52G opened: Net export drops to 0 MWe; turbine governor throttles overspeed.","cnmt-drill":"Containment Isolation & Spray drill: Isolation valves closed, Spray ON, pressure/rad transient.",scram:"Reactor SCRAM active: Control rods dropped, core flux decayed, 52G tripped automatically."},_c={container:null,onSyncLoad:null,onToast:null,mount(n,{onSyncLoad:t,onToast:e}={}){n&&(this.container=n,this.onSyncLoad=t,this.onToast=e,n.innerHTML=`
      <div class="mcr-pane-header">
        <div class="mcr-pane-title">
          <span>OPERATOR HMI CONTROL STATIONS (6 SUBSYSTEMS)</span>
          <span id="hmi-plant-mode-badge" class="status-badge ok">MODE 1 • POWER OP</span>
        </div>
        <div style="font-family:var(--font-mono);font-size:10px;color:var(--mcr-muted)">
          Direct operator command &amp; transient simulation controls
        </div>
      </div>

      <div class="hmi-grid">
        <!-- Station 1: Reactor Protection & Rod Control -->
        <div class="mcr-card">
          <div class="mcr-card-title">
            <span>1. Reactor Protection &amp; Rod Control</span>
            <span id="hmi-rx-status" class="status-badge ok">MODE 1 · NOMINAL</span>
          </div>
          <div class="hmi-btn-row">
            <button type="button" id="btn-hmi-scram" class="mcr-btn danger">REACTOR SCRAM</button>
            <button type="button" id="btn-hmi-reset-trip" class="mcr-btn success">RESET TRIP</button>
            <button type="button" id="btn-hmi-rod-auto" class="mcr-btn active">AUTO</button>
            <button type="button" id="btn-hmi-rod-man" class="mcr-btn">MANUAL</button>
          </div>
          <div class="hmi-btn-row">
            <button type="button" id="btn-hmi-rod-in" class="mcr-btn">INSERT (-12)</button>
            <button type="button" id="btn-hmi-rod-out" class="mcr-btn">WITHDRAW (+12)</button>
            <button type="button" id="btn-hmi-boron-down" class="mcr-btn">BORON -25</button>
            <button type="button" id="btn-hmi-boron-up" class="mcr-btn">BORON +25</button>
          </div>
          <div style="margin-top:8px">
            <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:10px">
              <span style="color:var(--mcr-muted)">Rod Bank D Position</span>
              <span id="hmi-rod-steps" style="color:var(--mcr-ink-strong);font-weight:700">201 / 228 steps</span>
            </div>
            <div class="hmi-progress-track">
              <div id="hmi-rod-bar" class="hmi-progress-fill" style="width:88%"></div>
            </div>
          </div>
          <div class="hmi-kv-grid">
            <div class="hmi-kv"><div class="hmi-kv-label">Neutron Flux</div><div id="hmi-flux" class="hmi-kv-val">100.0 %</div></div>
            <div class="hmi-kv"><div class="hmi-kv-label">Reactivity / Period</div><div id="hmi-react-per" class="hmi-kv-val">0.0 pcm • STABLE</div></div>
            <div class="hmi-kv"><div class="hmi-kv-label">Fuel Centerline</div><div id="hmi-fuel-t" class="hmi-kv-val">1185 °C</div></div>
            <div class="hmi-kv"><div class="hmi-kv-label">Boron / Min DNBR</div><div id="hmi-boron-dnbr" class="hmi-kv-val">450 ppm • 2.18</div></div>
          </div>
        </div>

        <!-- Station 2: Primary RCS & Pressurizer -->
        <div class="mcr-card">
          <div class="mcr-card-title">
            <span>2. Primary RCS &amp; Pressurizer</span>
            <span id="hmi-pzr-p" class="status-badge ok">15.50 MPa</span>
          </div>
          <div class="hmi-btn-row">
            <button type="button" id="btn-hmi-rcp1" class="mcr-btn active">RCP-1: <span id="hmi-rcp1-lbl">RUN</span></button>
            <button type="button" id="btn-hmi-rcp2" class="mcr-btn active">RCP-2: <span id="hmi-rcp2-lbl">RUN</span></button>
          </div>
          <div style="margin-top:8px;font-family:var(--font-mono);font-size:9.5px;color:var(--mcr-muted)">PZR BACKUP HEATERS</div>
          <div class="hmi-btn-row">
            <button type="button" class="mcr-btn active" data-htr-mode="AUTO">AUTO</button>
            <button type="button" class="mcr-btn" data-htr-mode="ON">ON</button>
            <button type="button" class="mcr-btn" data-htr-mode="OFF">OFF</button>
          </div>
          <div style="margin-top:7px;font-family:var(--font-mono);font-size:9.5px;color:var(--mcr-muted)">PZR SPRAY VALVE</div>
          <div class="hmi-btn-row">
            <button type="button" class="mcr-btn active" data-spr-mode="AUTO">AUTO</button>
            <button type="button" class="mcr-btn" data-spr-mode="ON">ON</button>
            <button type="button" class="mcr-btn" data-spr-mode="OFF">OFF</button>
          </div>
          <div class="hmi-kv-grid">
            <div class="hmi-kv"><div class="hmi-kv-label">RCP-1 / RCP-2</div><div id="hmi-rcps-rpm" class="hmi-kv-val">1485 / 1485 RPM</div></div>
            <div class="hmi-kv"><div class="hmi-kv-label">PZR Level / Subcool</div><div id="hmi-pzr-sub" class="hmi-kv-val">58.0% • 18.8°C</div></div>
            <div class="hmi-kv"><div class="hmi-kv-label">Heater / Spray</div><div id="hmi-htr-spr" class="hmi-kv-val">240 kW • 8%</div></div>
            <div class="hmi-kv"><div class="hmi-kv-label">CVCS Chg / Let</div><div id="hmi-cvcs-val" class="hmi-kv-val">5.2 / 5.2 kg/s</div></div>
          </div>
        </div>

        <!-- Station 3: Secondary Turbine, Feedwater & 52G Grid -->
        <div class="mcr-card">
          <div class="mcr-card-title">
            <span>3. Turbine, Feedwater &amp; 52G Grid</span>
            <span id="hmi-bkr-state" class="status-badge ok">52G CLOSED</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px">
            <span style="font-family:var(--font-mono);font-size:10px;color:var(--mcr-muted)">Load Demand</span>
            <input type="range" id="hmi-load-slider" class="mcr-slider" min="0" max="100" value="100" style="flex:1" aria-label="HMI Load Demand Percent" />
            <span id="hmi-load-val" style="font-family:var(--font-mono);font-size:11px;font-weight:700;color:var(--mcr-sky);min-width:34px;text-align:right">100%</span>
          </div>
          <div class="hmi-btn-row">
            <button type="button" class="mcr-btn" data-load-preset="25">25%</button>
            <button type="button" class="mcr-btn" data-load-preset="50">50%</button>
            <button type="button" class="mcr-btn" data-load-preset="75">75%</button>
            <button type="button" class="mcr-btn" data-load-preset="100">100%</button>
            <button type="button" id="btn-hmi-bkr52g" class="mcr-btn amber">TOGGLE 52G</button>
          </div>
          <div class="hmi-btn-row">
            <button type="button" id="btn-hmi-mfp1" class="mcr-btn active">MFP-1: <span id="hmi-mfp1-lbl">RUN</span></button>
            <button type="button" id="btn-hmi-mfp2" class="mcr-btn active">MFP-2: <span id="hmi-mfp2-lbl">RUN</span></button>
          </div>
          <div class="hmi-kv-grid">
            <div class="hmi-kv"><div class="hmi-kv-label">Gross / Net MWe</div><div id="hmi-mwe" class="hmi-kv-val">1050 / 1002 MWe</div></div>
            <div class="hmi-kv"><div class="hmi-kv-label">Turbine / Freq</div><div id="hmi-rpm-hz" class="hmi-kv-val">1500 RPM • 50.00 Hz</div></div>
            <div class="hmi-kv"><div class="hmi-kv-label">Steam P / Flow</div><div id="hmi-stm-pf" class="hmi-kv-val">6.80 MPa • 1720 kg/s</div></div>
            <div class="hmi-kv"><div class="hmi-kv-label">Condenser / MSR</div><div id="hmi-cond-msr" class="hmi-kv-val">5.0 kPa • 267.0°C</div></div>
          </div>
        </div>

        <!-- Station 4: Cooling Water & Outfall -->
        <div class="mcr-card">
          <div class="mcr-card-title">
            <span>4. Cooling Water &amp; Outfall Sink</span>
            <span id="hmi-cw-badge" class="status-badge ok">48.0 m³/s</span>
          </div>
          <div class="hmi-btn-row">
            <button type="button" id="btn-hmi-cwp1" class="mcr-btn active">CWP-1: <span id="hmi-cwp1-lbl">ON</span></button>
            <button type="button" id="btn-hmi-cwp2" class="mcr-btn active">CWP-2: <span id="hmi-cwp2-lbl">ON</span></button>
            <button type="button" id="btn-hmi-makeup" class="mcr-btn active">Makeup: <span id="hmi-makeup-lbl">OPEN</span></button>
          </div>
          <div class="hmi-kv-grid">
            <div class="hmi-kv"><div class="hmi-kv-label">Basin Level</div><div id="hmi-basin-lvl" class="hmi-kv-val">82.5 %</div></div>
            <div class="hmi-kv"><div class="hmi-kv-label">Outfall / Return</div><div id="hmi-cw-temps" class="hmi-kv-val">32.0 / 22.0 °C</div></div>
            <div class="hmi-kv"><div class="hmi-kv-label">Approach / Range</div><div id="hmi-cw-appr" class="hmi-kv-val">4.2 / 10.0 °C</div></div>
            <div class="hmi-kv"><div class="hmi-kv-label">Heat Rejected</div><div id="hmi-qrej" class="hmi-kv-val">2050 MWth</div></div>
          </div>
        </div>

        <!-- Station 5: Containment, Safety & Auxiliary -->
        <div class="mcr-card">
          <div class="mcr-card-title">
            <span>5. Containment, Safety &amp; Aux</span>
            <span id="hmi-cnmt-badge" class="status-badge ok">101.3 kPa</span>
          </div>
          <div class="hmi-btn-row">
            <button type="button" class="mcr-btn active" data-spray-mode="AUTO">SPRAY AUTO</button>
            <button type="button" class="mcr-btn" data-spray-mode="ON">SPRAY ON</button>
            <button type="button" class="mcr-btn" data-spray-mode="OFF">SPRAY OFF</button>
            <button type="button" id="btn-hmi-cnmt-iso" class="mcr-btn">ISOL: <span id="hmi-iso-lbl">NORMAL</span></button>
          </div>
          <div class="hmi-btn-row">
            <button type="button" id="btn-hmi-edga" class="mcr-btn">EDG-A: <span id="hmi-edga-lbl">STANDBY</span></button>
            <button type="button" id="btn-hmi-edgb" class="mcr-btn">EDG-B: <span id="hmi-edgb-lbl">STANDBY</span></button>
          </div>
          <div class="hmi-kv-grid">
            <div class="hmi-kv"><div class="hmi-kv-label">Cnmt T / RH</div><div id="hmi-cnmt-trh" class="hmi-kv-val">28.5°C • 44.0%</div></div>
            <div class="hmi-kv"><div class="hmi-kv-label">RMS Radiation</div><div id="hmi-cnmt-rad" class="hmi-kv-val">0.002 mSv/h</div></div>
            <div class="hmi-kv"><div class="hmi-kv-label">ECCS / RWST</div><div id="hmi-eccs-rwst" class="hmi-kv-val">4.20 MPa • 96.5%</div></div>
            <div class="hmi-kv"><div class="hmi-kv-label">SFP Temp / Lvl</div><div id="hmi-sfp-val" class="hmi-kv-val">31.4°C • 98.2%</div></div>
          </div>
        </div>

        <!-- Station 6: Transient Training Drills -->
        <div class="mcr-card">
          <div class="mcr-card-title">
            <span>6. Transient Training Drills</span>
            <span id="hmi-drill-id" class="status-badge ok">NORMAL</span>
          </div>
          <div class="hmi-btn-row">
            <button type="button" class="mcr-btn active" data-scenario="normal">100% Base-Load</button>
            <button type="button" class="mcr-btn" data-scenario="load-follow">65% Load-Follow</button>
            <button type="button" class="mcr-btn" data-scenario="rcp-trip">Single RCP-2 Trip</button>
            <button type="button" class="mcr-btn" data-scenario="load-reject">52G Load Rejection</button>
            <button type="button" class="mcr-btn amber" data-scenario="cnmt-drill">Cnmt Isolation/Spray</button>
            <button type="button" class="mcr-btn danger" data-scenario="scram">Reactor SCRAM</button>
          </div>
          <div id="hmi-scenario-desc" style="margin-top:10px;padding:8px;border-radius:6px;background:rgba(7,13,24,0.85);border:1px solid rgba(51,65,85,0.75);font-size:11px;color:var(--mcr-ink);line-height:1.45">
            ${xc.normal}
          </div>
        </div>
      </div>
    `,this._bindEvents())},_bindEvents(){var e,i,a,s,r,o,l,c,d,h,p,u,m,v,g,f,_,M,x,C;const n=y=>{const T=document.getElementById("hmi-load-slider"),A=document.getElementById("hmi-load-val");T&&(T.value=String(y)),A&&(A.textContent=`${y}%`),typeof this.onSyncLoad=="function"&&this.onSyncLoad(y)},t=(y,T="info")=>{typeof this.onToast=="function"&&this.onToast(y,T)};(e=document.getElementById("btn-hmi-scram"))==null||e.addEventListener("click",()=>{St.scram("Operator Manual SCRAM Actuated from HMI"),n(0),t("REACTOR SCRAM INITIATED","crit")}),(i=document.getElementById("btn-hmi-reset-trip"))==null||i.addEventListener("click",()=>{if(!St.data.scramActive){t("No active Reactor Trip to reset");return}St.resetTrip(),n(25),t("Trip Reset — 25% Startup Power")}),(a=document.getElementById("btn-hmi-rod-auto"))==null||a.addEventListener("click",()=>{St.toggleAuto(!0),t("Rod Control: AUTO")}),(s=document.getElementById("btn-hmi-rod-man"))==null||s.addEventListener("click",()=>{St.toggleAuto(!1),t("Rod Control: MANUAL")}),(r=document.getElementById("btn-hmi-rod-in"))==null||r.addEventListener("click",()=>{St.moveRods(-12),n(Math.round(St.targetPower*100))}),(o=document.getElementById("btn-hmi-rod-out"))==null||o.addEventListener("click",()=>{St.moveRods(12),n(Math.round(St.targetPower*100))}),(l=document.getElementById("btn-hmi-boron-down"))==null||l.addEventListener("click",()=>{St.setBoron(-25),t(`Boron diluted to ${St.data.boronPpm} ppm`)}),(c=document.getElementById("btn-hmi-boron-up"))==null||c.addEventListener("click",()=>{St.setBoron(25),t(`Boron borated to ${St.data.boronPpm} ppm`)}),(d=document.getElementById("btn-hmi-rcp1"))==null||d.addEventListener("click",()=>{St.toggleRcp(1),t(`RCP-1 ${St.data.rcp1On?"STARTED":"TRIPPED"}`,St.data.rcp1On?"info":"warn")}),(h=document.getElementById("btn-hmi-rcp2"))==null||h.addEventListener("click",()=>{St.toggleRcp(2),t(`RCP-2 ${St.data.rcp2On?"STARTED":"TRIPPED"}`,St.data.rcp2On?"info":"warn")}),this.container.querySelectorAll("[data-htr-mode]").forEach(y=>{y.addEventListener("click",()=>{St.setPzrHeaterMode(y.dataset.htrMode),t(`PZR Heaters: ${y.dataset.htrMode}`)})}),this.container.querySelectorAll("[data-spr-mode]").forEach(y=>{y.addEventListener("click",()=>{St.setPzrSprayMode(y.dataset.sprMode),t(`PZR Spray: ${y.dataset.sprMode}`)})}),(p=document.getElementById("hmi-load-slider"))==null||p.addEventListener("input",y=>{const T=parseInt(y.target.value,10);St.setLoadTarget(T),n(T)}),this.container.querySelectorAll("[data-load-preset]").forEach(y=>{y.addEventListener("click",()=>{const T=parseInt(y.dataset.loadPreset,10);St.setLoadTarget(T),n(T)})}),(u=document.getElementById("btn-hmi-bkr52g"))==null||u.addEventListener("click",()=>{St.toggleBreaker52G()?t(`Breaker 52G ${St.data.gridBreakerClosed?"CLOSED":"OPENED"}`):t("52G Close Blocked: Reset Reactor Trip first","warn")}),(m=document.getElementById("btn-hmi-mfp1"))==null||m.addEventListener("click",()=>{St.toggleMfp(1),t(`MFP-1 ${St.data.mfp1On?"RUNNING":"STOPPED"}`)}),(v=document.getElementById("btn-hmi-mfp2"))==null||v.addEventListener("click",()=>{St.toggleMfp(2),t(`MFP-2 ${St.data.mfp2On?"RUNNING":"STOPPED"}`)}),(g=document.getElementById("btn-hmi-cwp1"))==null||g.addEventListener("click",()=>{St.toggleCwp(1),t(`CWP-1 ${St.data.cwp1On?"ON":"OFF"}`)}),(f=document.getElementById("btn-hmi-cwp2"))==null||f.addEventListener("click",()=>{St.toggleCwp(2),t(`CWP-2 ${St.data.cwp2On?"ON":"OFF"}`)}),(_=document.getElementById("btn-hmi-makeup"))==null||_.addEventListener("click",()=>{St.toggleMakeup(),t(`Makeup Valve ${St.data.makeupValveOpen?"OPEN":"CLOSED"}`)}),this.container.querySelectorAll("[data-spray-mode]").forEach(y=>{y.addEventListener("click",()=>{St.toggleContainmentSpray(y.dataset.sprayMode),t(`Containment Spray: ${y.dataset.sprayMode}`)})}),(M=document.getElementById("btn-hmi-cnmt-iso"))==null||M.addEventListener("click",()=>{St.toggleContainmentIsolation(),t(`Containment Isolation: ${St.data.containmentIsolated?"ISOLATED":"NORMAL"}`,St.data.containmentIsolated?"warn":"info")}),(x=document.getElementById("btn-hmi-edga"))==null||x.addEventListener("click",()=>{St.toggleEdg("A"),t(`EDG-A: ${St.data.edgAStatus}`)}),(C=document.getElementById("btn-hmi-edgb"))==null||C.addEventListener("click",()=>{St.toggleEdg("B"),t(`EDG-B: ${St.data.edgBStatus}`)}),this.container.querySelectorAll("[data-scenario]").forEach(y=>{y.addEventListener("click",()=>{const T=y.dataset.scenario;St.runDrill(T),n(Math.round(St.targetPower*100));const A=document.getElementById("hmi-scenario-desc");A&&(A.textContent=xc[T]||""),t(`Training Drill: ${T.toUpperCase()}`,T==="scram"?"crit":"info")})})},update(n){var l,c,d,h,p,u,m,v,g,f,_,M,x,C;if(!this.container||!n)return;const t=(y,T)=>{const A=document.getElementById(y);A&&A.textContent!==T&&(A.textContent=T)},e=document.getElementById("hmi-plant-mode-badge");e&&(e.textContent=n.plantMode,e.className=`status-badge ${n.scramActive?"crit":!n.rcp1On||!n.rcp2On||!n.gridBreakerClosed?"warn":"ok"}`);const i=document.getElementById("hmi-rx-status");i&&(i.textContent=n.scramActive?"SCRAM TRIPPED":n.powerFraction<.04?"SHUTDOWN":"MODE 1 · NOMINAL",i.className=`status-badge ${n.scramActive?"crit":"ok"}`),(l=document.getElementById("btn-hmi-rod-auto"))==null||l.classList.toggle("active",n.autoControl),(c=document.getElementById("btn-hmi-rod-man"))==null||c.classList.toggle("active",!n.autoControl);const a=Math.round(n.rodBankSteps);t("hmi-rod-steps",`${a} / 228 steps`);const s=document.getElementById("hmi-rod-bar");s&&(s.style.width=`${Math.round(a/228*100)}%`),t("hmi-flux",`${Y(n.neutronFluxPct,1)} %`),t("hmi-react-per",`${n.reactivityPcm>=0?"+":""}${Y(n.reactivityPcm,1)} pcm • ${zs(n.reactorPeriodSec)}`),t("hmi-fuel-t",Y(n.fuelCenterlineTempC,0,"°C")),t("hmi-boron-dnbr",`${n.boronPpm} ppm • ${Y(n.dnbrEstimate,2)}`),t("hmi-pzr-p",Y(n.primaryPressureMPa,2,"MPa")),t("hmi-rcp1-lbl",n.rcp1On?"RUN":"TRIP"),t("hmi-rcp2-lbl",n.rcp2On?"RUN":"TRIP"),(d=document.getElementById("btn-hmi-rcp1"))==null||d.classList.toggle("active",n.rcp1On),(h=document.getElementById("btn-hmi-rcp1"))==null||h.classList.toggle("danger",!n.rcp1On),(p=document.getElementById("btn-hmi-rcp2"))==null||p.classList.toggle("active",n.rcp2On),(u=document.getElementById("btn-hmi-rcp2"))==null||u.classList.toggle("danger",!n.rcp2On),this.container.querySelectorAll("[data-htr-mode]").forEach(y=>y.classList.toggle("active",y.dataset.htrMode===n.pzrHeaterMode)),this.container.querySelectorAll("[data-spr-mode]").forEach(y=>y.classList.toggle("active",y.dataset.sprMode===n.pzrSprayMode)),t("hmi-rcps-rpm",`${n.rcp1Rpm} / ${n.rcp2Rpm} RPM`),t("hmi-pzr-sub",`${Y(n.pzrLevelPct,1)}% • ${Y(n.subcoolingMarginC,1)}°C`),t("hmi-htr-spr",`${n.pzrHeaterKw} kW • ${n.pzrSprayPct}%`),t("hmi-cvcs-val",`${Y(n.chargingFlowKgS,1)} / ${Y(n.letdownFlowKgS,1)} kg/s`);const r=document.getElementById("hmi-bkr-state");r&&(r.textContent=n.gridBreakerClosed?"52G CLOSED":"52G OPEN",r.className=`status-badge ${n.gridBreakerClosed?"ok":"crit"}`),t("hmi-mfp1-lbl",n.mfp1On?"RUN":"OFF"),t("hmi-mfp2-lbl",n.mfp2On?"RUN":"OFF"),(m=document.getElementById("btn-hmi-mfp1"))==null||m.classList.toggle("active",n.mfp1On),(v=document.getElementById("btn-hmi-mfp2"))==null||v.classList.toggle("active",n.mfp2On),t("hmi-mwe",`${n.electricalPowerMW} / ${Y(n.netElectricalMW,0)} MWe`),t("hmi-rpm-hz",`${n.turbineRpm} RPM • ${Y(n.generatorFreqHz,2)} Hz`),t("hmi-stm-pf",`${Y(n.steamPressureMPa,2)} MPa • ${n.steamFlowKgS} kg/s`),t("hmi-cond-msr",`${Y(n.condenserPressureKPa,1)} kPa • ${Y(n.msrReheatTempC,1)}°C`),t("hmi-cw-badge",`${Y(n.coolingFlowM3S,1)} m³/s`),t("hmi-cwp1-lbl",n.cwp1On?"ON":"OFF"),t("hmi-cwp2-lbl",n.cwp2On?"ON":"OFF"),t("hmi-makeup-lbl",n.makeupValveOpen?"OPEN":"CLOSED"),(g=document.getElementById("btn-hmi-cwp1"))==null||g.classList.toggle("active",n.cwp1On),(f=document.getElementById("btn-hmi-cwp2"))==null||f.classList.toggle("active",n.cwp2On),(_=document.getElementById("btn-hmi-makeup"))==null||_.classList.toggle("active",n.makeupValveOpen),t("hmi-basin-lvl",`${Y(n.basinLevelPct,1)} %`),t("hmi-cw-temps",`${Y(n.coolingOutletTempC,1)} / ${Y(n.coolingInletTempC,1)} °C`),t("hmi-cw-appr",`${Y(n.towerApproachC,1)} / ${Y(n.towerRangeC,1)} °C`),t("hmi-qrej",`${n.heatRejectedMW} MWth`);const o=document.getElementById("hmi-cnmt-badge");o&&(o.textContent=Y(n.containmentPressureKPa,1,"kPa"),o.className=`status-badge ${n.containmentPressureKPa>110?"crit":"ok"}`),this.container.querySelectorAll("[data-spray-mode]").forEach(y=>y.classList.toggle("active",y.dataset.sprayMode===n.containmentSprayMode)),t("hmi-iso-lbl",n.containmentIsolated?"ISOLATED":"NORMAL"),(M=document.getElementById("btn-hmi-cnmt-iso"))==null||M.classList.toggle("amber",n.containmentIsolated),t("hmi-edga-lbl",n.edgAStatus),t("hmi-edgb-lbl",n.edgBStatus),(x=document.getElementById("btn-hmi-edga"))==null||x.classList.toggle("success",n.edgAStatus==="RUNNING"),(C=document.getElementById("btn-hmi-edgb"))==null||C.classList.toggle("success",n.edgBStatus==="RUNNING"),t("hmi-cnmt-trh",`${Y(n.containmentTempC,1)}°C • ${Y(n.containmentHumidityPct,1)}%`),t("hmi-cnmt-rad",Y(n.containmentRadMSvH,3,"mSv/h")),t("hmi-eccs-rwst",`${Y(n.eccsAccumMPa,2)} MPa • ${Y(n.rwstLevelPct,1)}%`),t("hmi-sfp-val",`${Y(n.sfpTempC,1)}°C • ${Y(n.sfpLevelPct,1)}%`),t("hmi-drill-id",n.scenarioId.toUpperCase()),this.container.querySelectorAll("[data-scenario]").forEach(y=>y.classList.toggle("active",y.dataset.scenario===n.scenarioId))}};function Fr(n,t,e,i={}){var _,M;if(!n||!Array.isArray(t)||t.length<2||!Array.isArray(e))return;const a=n.getBoundingClientRect();if(a.width<24||a.height<24)return;const s=Math.min(window.devicePixelRatio||1,2),r=Math.round(a.width),o=Math.round(a.height);(n.width!==r*s||n.height!==o*s)&&(n.width=r*s,n.height=o*s);const l=n.getContext("2d");if(!l)return;l.setTransform(s,0,0,s,0,0),l.clearRect(0,0,r,o),l.fillStyle="rgba(6, 11, 20, 0.85)",l.fillRect(0,0,r,o);const c=8,d=i.padR??92,h=14,p=16,u=Math.max(20,r-c-d),m=Math.max(20,o-h-p);l.strokeStyle="rgba(51, 65, 85, 0.45)",l.lineWidth=.8;for(let x=0;x<=4;x++){const C=h+x/4*m;l.beginPath(),l.moveTo(c,C),l.lineTo(r-d,C),l.stroke()}for(let x=0;x<=5;x++){const C=c+x/5*u;l.beginPath(),l.moveTo(C,h),l.lineTo(C,h+m),l.stroke()}const v=Number.isFinite((_=t[0])==null?void 0:_.t)?t[0].t:0,g=Number.isFinite((M=t[t.length-1])==null?void 0:M.t)?t[t.length-1].t:0;l.fillStyle="rgba(148, 163, 184, 0.72)",l.font="9px ui-monospace, SFMono-Regular, Menlo, monospace",l.fillText(`T${v>=0?"+":""}${v.toFixed(0)}s`,c,o-4);const f=`T${g>=0?"+":""}${g.toFixed(0)}s`;l.fillText(f,Math.max(c+40,r-d-42),o-4),i.yTag&&(l.fillStyle="rgba(148, 163, 184, 0.7)",l.fillText(i.yTag,c+3,h+9)),l.font="bold 9.5px ui-monospace, SFMono-Regular, Menlo, monospace",e.forEach((x,C)=>{var X;const y=Number.isFinite(x.min)?x.min:0,T=Number.isFinite(x.max)&&x.max>y?x.max:y+1;l.save(),l.strokeStyle=x.color,l.lineWidth=x.fill?2:1.65,x.dashed&&l.setLineDash([4,3]),l.beginPath();let A=c,b=h+m,S=0;for(let z=0;z<t.length;z++){const K=(X=t[z])==null?void 0:X[x.key],G=typeof K=="number"&&Number.isFinite(K)?K:y;S=G;const nt=c+z/(t.length-1)*u,st=Math.max(0,Math.min(1,(G-y)/(T-y))),V=h+(1-st)*m;z===0?l.moveTo(nt,V):l.lineTo(nt,V),A=nt,b=V}l.stroke(),x.fill&&(l.lineTo(A,h+m),l.lineTo(c,h+m),l.closePath(),l.fillStyle=x.fill,l.fill()),l.restore(),l.fillStyle=x.color,l.beginPath(),l.arc(A,b,2.7,0,Math.PI*2),l.fill();const P=typeof x.decimals=="number"?x.decimals:1,L=P>0?S.toFixed(P):String(Math.round(S)),I=x.unit?x.unit:"",F=h+12+C*17;l.fillStyle=x.color,l.fillText(`${x.label}`,r-d+6,F),l.fillStyle="#e2e8f0",l.fillText(`${L}${I}`,r-d+6,F+10)})}const Xi={container:null,lastSoeSeq:-1,mount(n,t){var e;n&&(this.container=n,n.innerHTML=`
      <div class="mcr-pane-header">
        <div class="mcr-pane-title">
          <span>PLANT ANALYTICS, EFFICIENCY &amp; KPI DASHBOARD</span>
          <span id="ana-mode-badge" class="status-badge ok">MODE 1 • POWER OP</span>
        </div>
        <div style="font-family:var(--font-mono);font-size:10px;color:var(--mcr-muted)">
          Live thermodynamic &amp; operational performance sourced from Unit-1 coupled PWR simulation
        </div>
      </div>

      <!-- 8 Live KPI Cards -->
      <div class="kpi-grid-8">
        <div class="kpi-card">
          <div class="kpi-card-label">Net Electrical Output</div>
          <div id="kpi-net-mwe" class="kpi-card-val" style="color:var(--mcr-emerald)">1002.0 MWe</div>
          <div id="kpi-gross-mwe" class="kpi-card-sub">Gross: 1050 MWe • Cumul: 12450.0 MWh</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card-label">Core Thermal Power</div>
          <div id="kpi-th-mw" class="kpi-card-val" style="color:var(--mcr-amber)">3100 MWth</div>
          <div id="kpi-flux-sub" class="kpi-card-sub">Flux: 100.0% • Period: STABLE</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card-label">Net Thermal Efficiency</div>
          <div id="kpi-net-eff" class="kpi-card-val" style="color:var(--mcr-sky)">32.3 %</div>
          <div id="kpi-gross-eff" class="kpi-card-sub">Gross Rankine: 33.9% • Iso: 88.4%</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card-label">Capacity Factor</div>
          <div id="kpi-cap-factor" class="kpi-card-val">100.0 %</div>
          <div id="kpi-avail-sub" class="kpi-card-sub">Grid Availability: 100.0%</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card-label">Net Heat Rate</div>
          <div id="kpi-heat-rate" class="kpi-card-val">10628 kJ/kWh</div>
          <div id="kpi-core-dt-sub" class="kpi-card-sub">Core ΔT: 34.0 °C</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card-label">Min DNBR Margin</div>
          <div id="kpi-dnbr" class="kpi-card-val">2.18</div>
          <div id="kpi-subcool-sub" class="kpi-card-sub">Subcooling: 18.8 °C</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card-label">Condenser Vacuum</div>
          <div id="kpi-cond-vac" class="kpi-card-val">5.0 kPa</div>
          <div id="kpi-cond-temp" class="kpi-card-sub">Sat Temp: 33.0 °C • Outfall: 32.0 °C</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-card-label">Auxiliary House Load</div>
          <div id="kpi-aux-load" class="kpi-card-val">48.0 MWe</div>
          <div id="kpi-aux-pct" class="kpi-card-sub">4.6% of Gross • 400.0 kV Bus</div>
        </div>
      </div>

      <!-- 3 Multi-Series Live Canvas Trend Charts -->
      <div class="analytics-charts-3">
        <div class="mcr-card">
          <div class="mcr-card-title">
            <span>Chart A: Power, Flux &amp; Rod Position</span>
            <span>MW / %</span>
          </div>
          <canvas id="chart-power-flux" class="analytics-chart-canvas"></canvas>
        </div>
        <div class="mcr-card">
          <div class="mcr-card-title">
            <span>Chart B: Primary &amp; Secondary Thermo-Hydraulics</span>
            <span>°C / MPa / %</span>
          </div>
          <canvas id="chart-rcs-thermo" class="analytics-chart-canvas"></canvas>
        </div>
        <div class="mcr-card">
          <div class="mcr-card-title">
            <span>Chart C: Efficiency, Condenser &amp; Cooling/Cnmt</span>
            <span>% / kPa / °C</span>
          </div>
          <canvas id="chart-eff-cooling" class="analytics-chart-canvas"></canvas>
        </div>
      </div>

      <!-- Bottom Grid: 6-Subsystem Breakdown Table + Energy Balance & SOE Log -->
      <div class="analytics-bottom-grid">
        <div class="mcr-card" style="overflow-x:auto">
          <div class="mcr-card-title">
            <span>Full 6-Subsystem Telemetry Breakdown</span>
            <span>LIVE AUDIT</span>
          </div>
          <table class="subsystem-table">
            <thead>
              <tr>
                <th>Subsystem</th>
                <th>Live Primary Metrics</th>
                <th>Setpoint / Design Limit</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody id="ana-subsystem-tbody"></tbody>
          </table>
        </div>

        <div style="display:flex;flex-direction:column;gap:10px">
          <div class="mcr-card">
            <div class="mcr-card-title">
              <span>Rankine Cycle Energy Balance</span>
              <span id="ana-balance-total">3100 MWth</span>
            </div>
            <div class="energy-balance-bar">
              <div id="bar-bal-net" style="width:32.3%;background:#10b981" title="Net Electrical Export"></div>
              <div id="bar-bal-aux" style="width:1.6%;background:#8b5cf6" title="Plant Auxiliary Load"></div>
              <div id="bar-bal-loss" style="width:66.1%;background:#0284c7" title="Condenser & Cooling Heat Rejection"></div>
            </div>
            <div style="display:flex;justify-content:space-between;font-family:var(--font-mono);font-size:10px;color:var(--mcr-muted)">
              <span id="lbl-bal-net" style="color:#6ee7b7">Net: 1002.0 MWe (32.3%)</span>
              <span id="lbl-bal-aux" style="color:#c4b5fd">Aux: 48.0 MWe (1.6%)</span>
              <span id="lbl-bal-loss" style="color:#7dd3fc">Rejected: 2050 MWth (66.1%)</span>
            </div>
          </div>

          <div class="mcr-card" style="flex:1;display:flex;flex-direction:column">
            <div class="mcr-card-title">
              <span>Sequence of Events (SOE) Log <span id="soe-count">(0)</span></span>
              <button type="button" id="btn-soe-clear" class="mcr-btn" style="height:20px;font-size:9.5px">Clear</button>
            </div>
            <div id="soe-log-list" class="soe-list mcr-scroll"></div>
          </div>
        </div>
      </div>
    `,(e=document.getElementById("btn-soe-clear"))==null||e.addEventListener("click",()=>{typeof t=="function"&&t()}))},drawCharts(n){!Array.isArray(n)||n.length<2||(Fr(document.getElementById("chart-power-flux"),n,[{key:"thMW",min:0,max:3250,color:"#fb923c",fill:"rgba(251,146,60,0.14)",label:"Thermal",unit:" MW",decimals:0},{key:"netMW",min:0,max:1150,color:"#34d399",label:"Net Elec",unit:" MW",decimals:0},{key:"fluxPct",min:0,max:110,color:"#facc15",dashed:!0,label:"Flux",unit:"%",decimals:1},{key:"rodPct",min:0,max:100,color:"#38bdf8",dashed:!0,label:"Rod Bank",unit:"%",decimals:1}],{yTag:"POWER & RODS"}),Fr(document.getElementById("chart-rcs-thermo"),n,[{key:"tHot",min:240,max:350,color:"#ef4444",fill:"rgba(239,68,68,0.10)",label:"T-Hot",unit:"°C",decimals:1},{key:"tCold",min:240,max:350,color:"#60a5fa",label:"T-Cold",unit:"°C",decimals:1},{key:"pPrim",min:12,max:17,color:"#fbbf24",label:"RCS P",unit:" MPa",decimals:2},{key:"pzrLvl",min:15,max:85,color:"#2dd4bf",dashed:!0,label:"PZR Lvl",unit:"%",decimals:1}],{yTag:"RCS THERMO"}),Fr(document.getElementById("chart-eff-cooling"),n,[{key:"effPct",min:0,max:40,color:"#38bdf8",fill:"rgba(56,189,248,0.12)",label:"Net Eff",unit:"%",decimals:1},{key:"condKPa",min:2,max:12,color:"#a78bfa",label:"Cond Vac",unit:" kPa",decimals:1},{key:"coolOutC",min:18,max:45,color:"#22d3ee",label:"Outfall",unit:"°C",decimals:1},{key:"cnmtKPa",min:95,max:145,color:"#fb7185",dashed:!0,label:"Cnmt P",unit:" kPa",decimals:1}],{yTag:"EFF & SINK"}))},update(n,t,e,i){if(!this.container||!n)return;const a=(m,v)=>{const g=document.getElementById(m);g&&g.textContent!==v&&(g.textContent=v)},s=document.getElementById("ana-mode-badge");s&&(s.textContent=n.plantMode,s.className=`status-badge ${n.scramActive?"crit":!n.rcp1On||!n.rcp2On||!n.gridBreakerClosed?"warn":"ok"}`),a("kpi-net-mwe",`${Y(n.netElectricalMW,1)} MWe`),a("kpi-gross-mwe",`Gross: ${n.electricalPowerMW} MWe • Cumul: ${Y(n.cumulativeMWh,1)} MWh`),a("kpi-th-mw",`${n.thermalPowerMW} MWth`),a("kpi-flux-sub",`Flux: ${Y(n.neutronFluxPct,1)}% • Period: ${zs(n.reactorPeriodSec)}`),a("kpi-net-eff",`${Y(n.netEfficiencyPct,1)} %`),a("kpi-gross-eff",`Gross Rankine: ${Y(n.thermalEffPct,1)}% • Iso: ${Y(n.turbineIsoEffPct,1)}%`),a("kpi-cap-factor",`${Y(n.capacityFactorPct,1)} %`),a("kpi-avail-sub",`Grid Availability: ${Y(n.availabilityPct,1)}%`),a("kpi-heat-rate",`${Math.round(n.heatRateKJ||0)} kJ/kWh`),a("kpi-core-dt-sub",`Core ΔT: ${Y(n.coreDeltaTC,1)} °C`),a("kpi-dnbr",Y(n.dnbrEstimate,2)),a("kpi-subcool-sub",`Subcooling: ${Y(n.subcoolingMarginC,1)} °C`),a("kpi-cond-vac",`${Y(n.condenserPressureKPa,1)} kPa`),a("kpi-cond-temp",`Sat Temp: ${Y(n.condenserTempC,1)} °C • Outfall: ${Y(n.coolingOutletTempC,1)} °C`);const r=n.electricalPowerMW>10?n.auxLoadMW/n.electricalPowerMW*100:100;a("kpi-aux-load",`${Y(n.auxLoadMW,1)} MWe`),a("kpi-aux-pct",`${Y(r,1)}% of Gross • ${Y(n.gridVoltageKV,1)} kV Bus`),this.drawCharts(t);const o=Math.max(1,n.thermalPowerMW),l=Math.min(45,n.netElectricalMW/o*100),c=Math.min(15,n.auxLoadMW/o*100),d=Math.max(0,100-l-c);a("ana-balance-total",`${n.thermalPowerMW} MWth`);const h=document.getElementById("bar-bal-net"),p=document.getElementById("bar-bal-aux"),u=document.getElementById("bar-bal-loss");h&&(h.style.width=`${l.toFixed(1)}%`),p&&(p.style.width=`${c.toFixed(1)}%`),u&&(u.style.width=`${d.toFixed(1)}%`),a("lbl-bal-net",`Net: ${Y(n.netElectricalMW,1)} MWe (${l.toFixed(1)}%)`),a("lbl-bal-aux",`Aux: ${Y(n.auxLoadMW,1)} MWe (${c.toFixed(1)}%)`),a("lbl-bal-loss",`Rejected: ${n.heatRejectedMW} MWth (${d.toFixed(1)}%)`),this._renderSubsystemTable(n),this._renderSoe(e,i)},_renderSubsystemTable(n){const t=document.getElementById("ana-subsystem-tbody");if(!t)return;const e=[{name:"1. Reactor Core",metrics:`${n.thermalPowerMW} MWth • ${Y(n.neutronFluxPct,1)}% Flux • Rod ${Math.round(n.rodBankSteps)}/228 • Fuel ${Y(n.fuelCenterlineTempC,0)}°C`,limit:"3100 MWth / DNBR >= 1.30",status:n.scramActive?["crit","TRIPPED"]:n.dnbrEstimate<1.5?["warn","MARGIN"]:["ok","NOMINAL"]},{name:"2. Primary RCS",metrics:`${Y(n.primaryPressureMPa,2)} MPa • ${Y(n.primaryHotTempC,1)}/${Y(n.primaryColdTempC,1)}°C • ${n.primaryFlowKgS} kg/s • PZR ${Y(n.pzrLevelPct,1)}%`,limit:"15.50 MPa / Subcool >= 12°C",status:n.subcoolingMarginC<12||n.primaryPressureMPa<14.8||n.primaryPressureMPa>16.05?["crit","ALARM"]:!n.rcp1On||!n.rcp2On?["warn","DEGRADED"]:["ok","NOMINAL"]},{name:"3. Turbine & Feedwater",metrics:`${Y(n.steamPressureMPa,2)} MPa • ${n.steamFlowKgS} kg/s • ${n.turbineRpm} RPM • Vib ${n.turbineVibUm} um • SG ${Y(n.sg1LevelPct,1)}%`,limit:"1500 RPM / Cond <= 8.0 kPa",status:n.condenserPressureKPa>8||n.turbineRpm>1550?["warn","CAUTION"]:["ok","NOMINAL"]},{name:"4. Cooling Sink & Outfall",metrics:`Outfall ${Y(n.coolingOutletTempC,1)}°C • Return ${Y(n.coolingInletTempC,1)}°C • ${Y(n.coolingFlowM3S,1)} m³/s • Basin ${Y(n.basinLevelPct,1)}%`,limit:"48.0 m³/s / Basin 60–95%",status:!n.cwp1On||!n.cwp2On?["warn","1-PUMP"]:["ok","NOMINAL"]},{name:"5. Containment & Safety",metrics:`${Y(n.containmentPressureKPa,1)} kPa • ${Y(n.containmentTempC,1)}°C • RMS ${Y(n.containmentRadMSvH,3)} mSv/h • RWST ${Y(n.rwstLevelPct,1)}%`,limit:"101.3 kPa / RMS < 0.05 mSv/h",status:n.containmentPressureKPa>110||n.containmentRadMSvH>.05?["crit","ISOLATED"]:["ok","NOMINAL"]},{name:"6. Auxiliary, EDG & Grid",metrics:`Boron ${n.boronPpm} ppm • SFP ${Y(n.sfpTempC,1)}°C • EDG ${n.edgAStatus}/${n.edgBStatus} • ${Y(n.gridVoltageKV,1)} kV`,limit:"400.0 kV / 52G Closed",status:n.gridBreakerClosed?["ok","NOMINAL"]:["warn","52G OPEN"]}];t.innerHTML=e.map(i=>`
      <tr>
        <td style="font-weight:700;color:var(--mcr-ink-strong);white-space:nowrap">${i.name}</td>
        <td style="font-family:var(--font-mono);font-size:10.5px">${i.metrics}</td>
        <td style="font-family:var(--font-mono);font-size:10px;color:var(--mcr-muted);white-space:nowrap">${i.limit}</td>
        <td><span class="status-badge ${i.status[0]}">${i.status[1]}</span></td>
      </tr>
    `).join("")},_renderSoe(n,t){const e=document.getElementById("soe-log-list");if(!e||t===this.lastSoeSeq&&e.children.length>0)return;this.lastSoeSeq=t;const i=document.getElementById("soe-count");i&&(i.textContent=`(${n.length})`);const a={CRIT:"crit",WARN:"warn",OPER:"ok",INFO:"ok"};e.innerHTML=n.map(s=>`
      <div class="soe-row">
        <span style="color:var(--mcr-dim);flex-shrink:0">${s.tStr}</span>
        <span class="status-badge ${a[s.sev]||"ok"}" style="flex-shrink:0">${s.tag}</span>
        <span style="color:var(--mcr-ink)">${s.msg}</span>
      </div>
    `).join("")}},mi={lastTelemetryAt:0,initialized:!1,init(){if(this.initialized)return;this.initialized=!0;const n=Lg.mount();n&&(vc.mount(n.scadaEl,t=>{var e;this.selectComponent(t),this.showToast(`Selected ${((e=ys[t])==null?void 0:e.shortLabel)||t.toUpperCase()}`)}),_c.mount(n.hmiEl,{onSyncLoad:t=>this._syncQuickSlider(t),onToast:(t,e)=>this.showToast(t,e)}),Xi.mount(n.analyticsEl,()=>{St.events=[],St.logEvent("OPER","SOE","Sequence of Events log cleared by operator."),Xi.lastSoeSeq=-1,Xi._renderSoe(St.events,St.eventSeq)})),this._bindControls(),this._bindKeyboard(),wt.subscribe(t=>this._syncUI(t)),this._syncUI(wt.state),this.tickTelemetry(St.data,!0)},_bindControls(){var t,e,i,a,s,r,o,l,c,d,h,p,u;document.querySelectorAll("[data-ws-mode]").forEach(m=>{m.addEventListener("click",()=>this.setWorkspace(m.dataset.wsMode))}),(t=document.getElementById("btn-clear-selected"))==null||t.addEventListener("click",()=>{this.selectComponent(null)}),(e=document.getElementById("btn-ack-alarms"))==null||e.addEventListener("click",()=>{const m=St.acknowledgeAlarms();this.tickTelemetry(St.data,!0),this.showToast(m>0?`Acknowledged ${m} alarm(s)`:"No unacknowledged alarms")}),(i=document.getElementById("btn-cutaway"))==null||i.addEventListener("click",()=>this.toggleCutaway()),(a=document.getElementById("btn-explode"))==null||a.addEventListener("click",()=>this.toggleExplode()),(s=document.getElementById("btn-flow"))==null||s.addEventListener("click",()=>this.toggleFlow()),(r=document.getElementById("btn-toggle-labels"))==null||r.addEventListener("click",()=>{this.toggleLabels()}),(o=document.getElementById("label-filter"))==null||o.addEventListener("change",m=>{const v=m.target.value;wt.set({labelFilter:v}),typeof un.setFilter=="function"&&un.setFilter(v),this.showToast(`Label Filter: ${v.toUpperCase()}`)}),(l=document.getElementById("btn-reset-camera"))==null||l.addEventListener("click",()=>{this.resetCamera()}),(c=document.getElementById("btn-toggle-rail"))==null||c.addEventListener("click",()=>{const m=document.getElementById("mcr-left-rail"),v=document.getElementById("btn-toggle-rail");if(!m)return;const g=m.classList.toggle("collapsed");v&&(v.innerHTML=Ge(g?"chevron-right":"chevron-left",12))}),document.querySelectorAll("#mcr-scene-list [data-scene-id]").forEach(m=>{m.addEventListener("click",()=>{this.switchScene(m.dataset.sceneId)})}),document.querySelectorAll("#mcr-preset-grid [data-preset-id]").forEach(m=>{m.addEventListener("click",()=>{this.setCameraPreset(m.dataset.presetId)})});const n=document.getElementById("quick-power-slider");n==null||n.addEventListener("input",m=>{const v=parseInt(m.target.value,10);St.setLoadTarget(v),this._syncQuickSlider(v)}),(d=document.getElementById("btn-play-pause"))==null||d.addEventListener("click",()=>{this.togglePlayPause()}),(h=document.getElementById("btn-quick-100"))==null||h.addEventListener("click",()=>{wt.set({isPlaying:!0}),St.runDrill("normal"),this._syncQuickSlider(100),this.tickTelemetry(St.data,!0),this.showToast("100% Full Power Base-Load Restored")}),(p=document.getElementById("btn-quick-scram"))==null||p.addEventListener("click",()=>{wt.set({isPlaying:!0}),St.scram("Operator Manual SCRAM from Control Bar"),this._syncQuickSlider(0),this.tickTelemetry(St.data,!0),this.showToast("REACTOR SCRAM INITIATED","crit")}),(u=document.getElementById("btn-legend"))==null||u.addEventListener("click",()=>{wt.set({showLegend:!wt.state.showLegend})}),window.addEventListener("resize",()=>{wt.state.mcrWorkspace==="analytics"&&Xi.drawCharts(St.history)})},_bindKeyboard(){window.addEventListener("keydown",n=>{var e;const t=(e=n.target)==null?void 0:e.tagName;if(!(t==="INPUT"||t==="SELECT"||t==="TEXTAREA"))if(n.key==="1")this.setWorkspace("3d");else if(n.key==="2")this.setWorkspace("scada");else if(n.key==="3")this.setWorkspace("hmi");else if(n.key==="4")this.setWorkspace("analytics");else if(n.key==="c"||n.key==="C")this.toggleCutaway();else if(n.key==="e"||n.key==="E")this.toggleExplode();else if(n.key==="l"||n.key==="L")this.toggleLabels();else if(n.key==="a"||n.key==="A"){const i=St.acknowledgeAlarms();this.tickTelemetry(St.data,!0),this.showToast(i>0?`Acknowledged ${i} alarm(s)`:"Alarms Acknowledged")}else n.code==="Space"?(n.preventDefault(),this.togglePlayPause()):n.code==="Home"?(n.preventDefault(),this.resetCamera()):n.key==="Escape"&&(wt.state.mcrWorkspace!=="3d"?this.setWorkspace("3d"):this.selectComponent(null))})},_syncQuickSlider(n){const t=document.getElementById("quick-power-slider"),e=document.getElementById("quick-power-val");t&&(t.value=String(n)),e&&(e.textContent=`${n}%`);const i=document.getElementById("hmi-load-slider"),a=document.getElementById("hmi-load-val");i&&(i.value=String(n)),a&&(a.textContent=`${n}%`)},setWorkspace(n){var r,o,l,c,d;if(!["3d","scada","hmi","analytics"].includes(n))return;wt.set({mcrWorkspace:n});const t=document.getElementById("mcr-workspaces"),e=document.getElementById("workspace-scada"),i=document.getElementById("workspace-hmi"),a=document.getElementById("workspace-analytics"),s=n==="3d";t==null||t.classList.toggle("hidden",s),e==null||e.classList.toggle("hidden",n!=="scada"),i==null||i.classList.toggle("hidden",n!=="hmi"),a==null||a.classList.toggle("hidden",n!=="analytics"),(r=document.getElementById("mcr-left-rail"))==null||r.classList.toggle("hidden",!s),(o=document.getElementById("mcr-bottom-bar"))==null||o.classList.toggle("hidden",!s),(l=document.getElementById("labels-layer"))==null||l.classList.toggle("hidden",!s),s?(d=document.getElementById("circuit-legend"))==null||d.classList.toggle("hidden",!wt.state.showLegend):(c=document.getElementById("circuit-legend"))==null||c.classList.add("hidden"),document.querySelectorAll("[data-ws-mode]").forEach(h=>{h.classList.toggle("active",h.dataset.wsMode===n)}),this.tickTelemetry(St.data,!0),n==="analytics"&&requestAnimationFrame(()=>Xi.drawCharts(St.history))},async switchScene(n){if(!Rs.some(e=>e.id===n))return;wt.set({currentSceneId:n}),typeof pe.loadScene=="function"&&await pe.loadScene(n);const t=Rs.find(e=>e.id===n);t&&this.showToast(`Scene: ${t.shortName}`)},setCameraPreset(n){const t=vi.find(e=>e.id===n);t&&(wt.set({activeCameraPreset:n}),typeof pe.setCameraPreset=="function"?pe.setCameraPreset(n):typeof pe.flyTo=="function"&&pe.flyTo(t.pos,t.target))},resetCamera(){wt.set({activeCameraPreset:"iso"}),typeof pe.resetCamera=="function"?pe.resetCamera():typeof pe.setCameraPreset=="function"&&pe.setCameraPreset("iso"),this.showToast("Camera Reset")},toggleCutaway(){const n=wt.state.cutaway;typeof pe.toggleCutaway=="function"&&pe.toggleCutaway(),wt.state.cutaway===n&&wt.set({cutaway:!n}),this.showToast(wt.state.cutaway?"Cutaway Section Open":"Exterior Shell Closed")},toggleExplode(){const n=wt.state.exploded;typeof pe.toggleExplode=="function"&&pe.toggleExplode(),wt.state.exploded===n&&wt.set({exploded:!n}),this.showToast(wt.state.exploded?"Exploded Assembly View":"Assembled View")},toggleFlow(){const n=wt.state.flowVisible;typeof pe.toggleFlow=="function"&&pe.toggleFlow(),wt.state.flowVisible===n&&wt.set({flowVisible:!n}),this.showToast(wt.state.flowVisible?"Flow Streams Visible":"Flow Streams Hidden")},toggleLabels(){const n=wt.state.labelsVisible,t=!n;typeof un.setVisible=="function"&&un.setVisible(t),wt.state.labelsVisible===n&&wt.set({labelsVisible:t}),this.showToast(`Equipment Labels: ${wt.state.labelsVisible?"ON":"OFF"}`)},togglePlayPause(){const n=!wt.state.isPlaying;wt.set({isPlaying:n}),this.showToast(n?"Simulation Running":"Simulation Paused")},selectComponent(n){const t=n&&ys[n]?n:null;wt.set({selectedComponentId:t}),typeof pe.highlightComponent=="function"&&pe.highlightComponent(t),this._updateSelectedReadout(t,St.data)},_updateSelectedReadout(n,t){const e=document.getElementById("selected-equipment-readout"),i=document.getElementById("selected-eq-dot"),a=document.getElementById("selected-eq-text"),s=document.getElementById("btn-clear-selected");if(!e||!a)return;const r=n?ys[n]:null;if(!r){e.classList.remove("has-selection"),i&&(i.style.background="var(--mcr-dim)"),a.textContent="SELECTED: None",s==null||s.classList.add("hidden");return}const o=Aa[r.system]||Aa.structural,l=typeof r.getStatusText=="function"?r.getStatusText(t):r.code;e.classList.add("has-selection"),i&&(i.style.background=o.hex),a.textContent=`SELECTED: ${r.shortLabel||r.title} • ${l}`,s==null||s.classList.remove("hidden")},_syncUI(n){const t=document.getElementById("btn-cutaway");t&&(t.classList.toggle("active",n.cutaway),t.setAttribute("aria-pressed",String(!!n.cutaway)));const e=document.getElementById("btn-explode");e&&(e.classList.toggle("active",n.exploded),e.setAttribute("aria-pressed",String(!!n.exploded)));const i=document.getElementById("btn-flow");i&&(i.classList.toggle("active",n.flowVisible),i.setAttribute("aria-pressed",String(!!n.flowVisible)));const a=document.getElementById("btn-toggle-labels"),s=document.getElementById("label-toggle-text");a&&(a.classList.toggle("active",n.labelsVisible),a.setAttribute("aria-pressed",String(!!n.labelsVisible))),s&&(s.textContent=n.labelsVisible?"Labels: ON":"Labels: OFF");const r=document.getElementById("label-filter");r&&r.value!==n.labelFilter&&(r.value=n.labelFilter),document.querySelectorAll("#mcr-scene-list [data-scene-id]").forEach(p=>{p.classList.toggle("active",p.dataset.sceneId===n.currentSceneId)}),document.querySelectorAll("#mcr-preset-grid [data-preset-id]").forEach(p=>{p.classList.toggle("active",p.dataset.presetId===n.activeCameraPreset)});const o=document.getElementById("btn-play-pause"),l=document.getElementById("icon-play-pause"),c=document.getElementById("label-play-pause");o&&o.classList.toggle("active",n.isPlaying),l&&(l.innerHTML=Ge(n.isPlaying?"pause":"play",11)),c&&(c.textContent=n.isPlaying?"Pause":"Play");const d=document.getElementById("btn-legend"),h=document.getElementById("circuit-legend");d&&d.classList.toggle("active",n.showLegend),h&&h.classList.toggle("hidden",!n.showLegend||n.mcrWorkspace!=="3d")},tickTelemetry(n,t=!1){if(!n)return;const e=performance.now();if(!t&&e-this.lastTelemetryAt<180)return;this.lastTelemetryAt=e;const i=(h,p)=>{const u=document.getElementById(h);u&&u.textContent!==p&&(u.textContent=p)},a=Math.max(0,Number.isFinite(n.simTime)?n.simTime:0),s=Math.floor(a/60),r=(a%60).toFixed(1).padStart(4,"0");i("mcr-sim-clock",`T+${String(s).padStart(2,"0")}:${r}`),i("mcr-mode-text",n.plantMode);let o=0,l=0;for(const h of Object.values(St.alarms)){h.active&&(l++,h.sev==="crit"&&o++);const p=document.getElementById(h.id);p&&(p.className="alm-tile",h.active&&p.classList.add(h.ack?`ack-${h.sev}`:`unack-${h.sev}`))}const c=document.getElementById("mcr-mode-pill");c&&(c.className=`mcr-mode-pill${o>0?" crit":l>0?" warn":""}`),wt.state.selectedComponentId&&this._updateSelectedReadout(wt.state.selectedComponentId,n),i("stat-thermal",`${n.thermalPowerMW} MWth`),i("stat-mwe",`${Y(n.netElectricalMW,1)} MWe`),i("stat-primary",Y(n.primaryPressureMPa,2,"MPa")),i("stat-temps",`${Y(n.primaryHotTempC,1)} / ${Y(n.primaryColdTempC,1)}°C`),i("stat-subcool",Y(n.subcoolingMarginC,1,"°C")),i("stat-rpm",`${n.turbineRpm} RPM`),i("stat-cond",Y(n.condenserPressureKPa,1,"kPa")),i("stat-outfall",Y(n.coolingOutletTempC,1,"°C")),i("stat-cnmt",Y(n.containmentPressureKPa,1,"kPa"));const d=wt.state.mcrWorkspace;d==="scada"?vc.update(n):d==="hmi"?_c.update(n):d==="analytics"&&Xi.update(n,St.history,St.events,St.eventSeq)},showToast(n,t="info"){var a;const e=document.getElementById("toast-container");if(!e)return;const i=document.createElement("div");for(i.className=`mcr-toast${t==="warn"?" warn":t==="crit"?" crit":""}`,i.textContent=String(n??""),e.appendChild(i);e.children.length>4;)(a=e.firstElementChild)==null||a.remove();setTimeout(()=>{i.remove()},2600)}};function Ig(){window.__PLANT_DEBUG__={getState(){return wt.getState()},getSimulation(){const n=St;return{data:{...n.data},alarms:Object.fromEntries(Object.entries(n.alarms).map(([t,e])=>[t,{...e}])),historyLength:n.history.length,history:n.history.slice(-10),eventsCount:n.events.length}},getSceneInfo(){return typeof pe.getSceneInfo=="function"?pe.getSceneInfo():{sceneId:wt.state.currentSceneId,meshCount:0,triangleCount:0,drawCalls:0,textures:0,programs:0}},getRenderingAudit(){return typeof pe.getRenderingAudit=="function"?pe.getRenderingAudit():null},getLabelMetrics(){return typeof un.getMetrics=="function"?un.getMetrics():{labelsVisible:wt.state.labelsVisible,labelFilter:wt.state.labelFilter,totalLabels:0,visibleLabels:0,overlapCount:0,items:[]}},getPopupState(){const n=document.querySelectorAll("#info-panel, .equipment-popup-modal"),t=document.querySelectorAll('#info-panel:not(.hidden), .equipment-popup-modal:not(.hidden), [data-equipment-popup="open"]');return{hasInfoPanelDom:n.length>0,openPopupsCount:t.length}},setWorkspace(n){return typeof mi.setWorkspace=="function"?mi.setWorkspace(n):wt.set({mcrWorkspace:n}),wt.state.mcrWorkspace},async loadScene(n){return Rs.some(e=>e.id===n)?(await pe.loadScene(n),wt.state.currentSceneId):!1},setCameraPreset(n){const t=vi.find(e=>e.id===n);return t?(wt.set({activeCameraPreset:n}),typeof pe.setCameraPreset=="function"?pe.setCameraPreset(n):typeof pe.flyTo=="function"&&pe.flyTo(t.pos,t.target),!0):!1},flyTo(n,t){return typeof pe.flyTo=="function"?(pe.flyTo(n,t),!0):!1}}}async function Mc(){St.init();const n=document.getElementById("viewer-container"),t=document.getElementById("labels-layer"),e=document.getElementById("webgl-fallback");t&&typeof un.init=="function"&&un.init(t,a=>{a!=null&&a.componentId&&mi.selectComponent(a.componentId)}),pe.setCallbacks({onSelectComponent:a=>mi.selectComponent(a),onToast:(a,s)=>mi.showToast(a,s),onTickTelemetry:a=>mi.tickTelemetry(a)}),mi.init(),Ig(),n&&pe.init(n)?(e&&e.classList.add("hidden"),await pe.loadScene("plant"),pe.animate()):(e&&e.classList.remove("hidden"),wt.set({error:"WebGL2 context could not be initialized."}))}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",Mc):Mc();export{zt as B,Vt as C,Os as F,ie as G,ti as I,Ke as L,fe as M,Se as O,Ng as P,Ia as R,En as S,Tn as T,R as V,j as a,lt as b,Ta as c,bo as d,Fe as e,$o as f,W as g,Ug as m};
