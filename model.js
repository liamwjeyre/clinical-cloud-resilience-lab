/* Clinical Cloud Resilience Lab — independent, fictional architecture model. */
(function(root,factory){const v=factory();
  if(typeof module==='object'&&module.exports)module.exports=v;
  else root.ClinicalModel=v;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const BRIEF={budget:10250,peak:6,dbGB:900,archiveGB:74000,availability:99.9,capacity:14,prior:{cost:9277,clear:2,requirements:7,findings:24,restoreH:123.3,backupH:24,dbGB:200,instances:1}};
const DEFAULT={budget:10250,peak:6,dbGB:1200,archiveGB:77000,portalBase:2,portalMax:12,pacsPeak:7,lagMin:15,backupMin:30,failoverMin:25,pacsRestoreMin:30,priceMultiplier:1,opsMultiplier:1,dualSite:true,waf:true,mfa:true,pim:true,review:true,encryption:true,keys:true,privateNet:true,egress:true,immutable:true,monitor:true,cover:true,restoreDrill:true,separation:true,vendorGate:true,autoscale:true,retention:true};
const SITES=[
 {id:'A',name:'Primary cloud',where:'Ireland · independent failure domain A',tone:'blue',items:[['WAF + gateway','Only public workload endpoint; TLS, rate limits and filtering.'],['Portal pool','2 baseline → 12 instances; zone-aware, immutable deployment.'],['Patient SQL','Vendor-certified compatibility; 1,200 GB; private access.'],['Separated archives','Diagnostic images and correspondence in independent containers.']]},
 {id:'B',name:'Warm recovery site',where:'Ireland · independent failure domain B',tone:'teal',items:[['Recovery gateway','Pre-provisioned gateway and routed failover.'],['Warm portal pool','2 baseline → 12; same configuration and capacity quota.'],['Standby SQL','Replicated journal; fenced single writer and recovery promotion.'],['Archive replica','Independent pre-seeded copy; no full 74 TB restore on outage.']]},
 {id:'C',name:'Clinical premises',where:'Ireland · separate local dependency',tone:'amber',items:[['Fixed DICOM endpoint','Retain vendor address; redundant receiver / virtual IP subject to certification.'],['Local resilient queue','Encrypted spool, deduplication and receipt reconciliation.'],['Private redundant links','Independent circuits; no direct internet ingress.'],['Local recovery','Encrypted incremental backup and documented downtime procedure.']]},
 {id:'D',name:'Security and operations',where:'Ireland · isolated management and backup plane',tone:'slate',items:[['Identity + key custody','MFA, just-in-time privilege, customer-controlled keys and dual control.'],['Immutable backup vaults','Two in-country failure domains; distinct credentials; locked retention.'],['Central monitoring','Security logs, service probes, replication lag, capacity and 24/7 escalation.'],['Policy boundary','Deny unapproved egress, quarterly review, data inventory and audit trail.']]}
];
const DATA=[
 {name:'Patient records',size:'900 GB database',class:'Restricted / special category',contract:'Ireland only',paths:'Primary SQL · warm SQL · locked Irish backup vaults',owner:'Clinical data owner'},
 {name:'Diagnostic images',size:'74 TB archive',class:'Restricted / identifiable health data',contract:'EEA permitted; Ireland selected',paths:'Local queue · separated archive A/B · locked Irish vaults',owner:'Imaging service owner'},
 {name:'Referral correspondence',size:'Volume not supplied',class:'Confidential; health content treated as restricted',contract:'EEA / UK permitted by brief; Ireland selected',paths:'Separate correspondence A/B · restricted backup namespace',owner:'Referral service owner'}
];
const PHASES=[
 {phase:'01',route:'Retain / selectively migrate',title:'PACS imaging',duration:'Weeks 1–6 (illustrative)',why:'Keep the fixed DICOM address; pre-seed the 74 TB archive and validate durable queueing, redundant receiver and private links.',gate:'Vendor signs off on fixed-address HA; sample hashes/manifests and full object counts reconcile; restore and 6× test pass.',rollback:'Keep original archive authoritative and replay verified pending studies; no destructive cutover.'},
 {phase:'02',route:'Replatform',title:'Patient administration',duration:'Weeks 7–10 (illustrative)',why:'Move SQL Server 2014 only after certification of an appropriate supported version / managed compatibility; preserve patient identifiers and dependencies.',gate:'Schema, licensing, integrity, reconciliation, performance, replication and recovery drill approved.',rollback:'Fenced writer; controlled return to original database with reconciled transaction deltas.'},
 {phase:'03',route:'Rehost, then modernise',title:'Clinical portal',duration:'Weeks 11–14 (illustrative)',why:'Retain Windows/IIS compatibility before refactoring legacy .NET; document the single-developer dependency and create test coverage.',gate:'Clinical user acceptance; dependency, accessibility, security, 6× load and failover tests; approved runbooks.',rollback:'Reverse traffic switch; keep data changes reconciled with the single authoritative database.'},
 {phase:'04',route:'Optimise / evidence',title:'Operational handover',duration:'Weeks 15–16 (illustrative)',why:'Validate SLO, on-call rotation, access reviews, costs and recovery before retiring the legacy estate.',gate:'Clinical, data-protection, security, finance and operations owners sign off; requirements and residual risks logged.',rollback:'Extend parallel running; defer decommissioning until acceptance.'}
];
const APPRAISALS=[
 ['Container platform','Defer','Legacy Windows/.NET compatibility and lean team make a platform change premature. Revisit after modernisation and automated tests.'],
 ['Serverless functions','Pilot','Isolated synthetic referral validation and queue processing; no patient payloads until controls and cost thresholds are validated.'],
 ['API / event tier','Pilot','Decouple referral intake with idempotent events, retries, dead-letter queues, correlation and replay.'],
 ['Analytics / big data','Defer','No justified near-term use case; start with operational aggregates and data minimisation.'],
 ['AI / machine learning','Pilot, non-clinical only','Synthetic support / documentation use cases first. No diagnostic use or patient-level accuracy claims; new high-risk use requires DPIA, applicable regulatory assessment and clinical review.'],
 ['Fog / edge computing','Defer','Retained durable local receiver already meets the conceptual local dependency. Reassess latency and connectivity evidence before extra platforms.']
];
function cost(c){const peakHours=26, monthHours=730;
 const items=[
 ['Portal baseline',c.portalBase*(c.dualSite?2:1)*140,'€140 / instance-month from original brief; both sites'],
 ['Burst compute',Math.max(0,c.portalMax-c.portalBase)*140*peakHours/monthHours,'26 peak hours / month; active site assumption'],
 ['Database compute',(c.dualSite?2:1)*850,'€850 / site-month planning allowance, not a quote'],
 ['Database storage',c.dbGB*(c.dualSite?2:1)*.12,'€0.12 / GB-month scenario rate'],
 ['Archive replicas',c.archiveGB*(.021+(c.dualSite?.018:0)),'Primary €0.021 / GB-month from brief; online recovery copy €0.018 planning rate, subject to access and throughput quote'],
 ['Immutable backup storage',c.archiveGB*(c.dualSite?2:1)*.004+40,'€0.004 / GB-month illustrative archive backup allowance + €40 journal/version reserve'],
 ['Private connectivity',380,'Illustrative incremental leased circuits / private network allowance'],
 ['PACS local resilience',500,'Illustrative incremental equipment / support allowance'],
 ['24/7 escalation',c.cover?950:0,'Existing-team incremental co-managed coverage allowance; not full staffing'],
 ['Identity and key services',240,'Illustrative allowance'],
 ['Gateway and WAF',c.waf?220:120,'Illustrative allowance'],
 ['Egress and access controls',c.egress?200:80,'Illustrative allowance'],
 ['Observability',c.monitor?280:80,'Illustrative allowance'],
 ['Recovery exercises',c.restoreDrill?120:0,'Illustrative monthly reserve']
 ].map(([label,amount,note])=>({label,amount:amount*c.priceMultiplier,note}));
 const base=items.reduce((a,b)=>a+b.amount,0);
 items.push({label:'Contingency (10%)',amount:base*.10,note:'10% of recurring estimate'});
 const total=base*1.10;
 return {items,total,headroom:c.budget-total,used:total/c.budget*100};}
function assess(c=DEFAULT){const costs=cost(c);const ops=10.5*c.opsMultiplier;const portalNeed=c.portalBase*c.peak;
 const q=(id,pillar,title,pass,proof,gate)=>({id,pillar,title,pass:!!pass,proof,gate});
 const checks=[
 q('S01','Security','Named restricted patient access',c.review&&c.pim,'Named clinical roles; quarterly recertification and JIT access','Export role assignments and recertification attestation.'),
 q('S02','Security','Patient database encryption',c.encryption&&c.keys,'Encryption at rest and in transit with customer-controlled keys','Inspect database, TLS and key policies.'),
 q('S03','Security','Named diagnostic image access',c.review&&c.pim,'Named imaging roles; quarterly review','Sample identities and clinical access approvals.'),
 q('S04','Security','Imaging archive encryption',c.encryption&&c.keys,'Encrypted objects, keys and encrypted local spool','Inspect archive and DICOM transport configuration.'),
 q('S05','Security','Referral correspondence protected',c.encryption&&c.separation,'Separate namespace and encryption; health content restricted','Test access boundary and content classification.'),
 q('S06','Security','Standby replica egress restricted',c.egress&&c.privateNet,'Allowlisted private routes; block unapproved destinations','Attempt a controlled prohibited transfer.'),
 q('S07','Security','Backup vault egress restricted',c.egress&&c.privateNet,'Separate identities and deny unapproved external targets','Test isolation and backup export role.'),
 q('S08','Security','Database egress restricted',c.egress&&c.privateNet,'Private endpoint and egress policy','Test public reachability and export denial.'),
 q('S09','Security','Object store egress restricted',c.egress&&c.privateNet,'Public access blocked; controlled private egress','Test object policy and denied transfer.'),
 q('S10','Security','Public edge inspected',c.waf&&c.privateNet,'WAF, TLS, rate limits; only gateway public','Test benign WAF rule and ingress inventory.'),
 q('S11','Security','Replica encrypted',c.encryption&&c.keys,'Encrypted standby database in approved boundary','Verify key access and encrypted replication.'),
 q('S12','Security','Backups encrypted and immutable',c.encryption&&c.keys&&c.immutable,'Locked vault, independent credentials and encryption','Test attempted deletion and authorised restore.'),
 q('S13','Security','Local PACS private',c.privateNet,'Redundant private links; no public host listener','Verify segmentation and closed public ports.'),
 q('S14','Security','Identity plane restricted',c.privateNet&&c.pim,'No public admin interface; JIT privileged roles','Review administrative ingress and elevation logs.'),
 q('S15','Security','Monitoring private and controlled',c.privateNet&&c.monitor,'Private management endpoints; redacted logs','Review log access, routing and residency.'),
 q('R01','Reliability','Portal recovery point ≤4 h',c.backupMin<=240&&c.lagMin<=240&&c.dualSite,'Incremental snapshots and replicated state','Measure last durable transaction in drill.'),
 q('R02','Reliability','PACS recovery time ≤4 h',c.pacsRestoreMin<=240&&c.dualSite&&c.vendorGate&&c.restoreDrill,'Redundant fixed-address receiver; pre-seeded archive','Vendor-approved failover and clinical verification.'),
 q('R03','Reliability','PACS data loss ≤1 h',c.backupMin<=60&&c.lagMin<=60&&c.dualSite&&c.vendorGate,'Durable journal and incremental backup','Reconcile image manifest, queue and last durable study.'),
 q('R04','Reliability','Patient administration data loss ≤1 h',c.lagMin<=60&&c.backupMin<=60&&c.dualSite&&c.immutable,'Replicated SQL journal and point-in-time recovery','Measure RPO from transaction reconciliation.'),
 q('R05','Reliability','No single portal instance',c.portalBase>=2&&c.dualSite&&c.failoverMin<=240&&c.restoreDrill,'Minimum two per site; warm secondary and failover runbook','Exercise instance loss and full primary-domain loss.'),
 q('R06','Reliability','Database fits current 900 GB',c.dbGB>=BRIEF.dbGB*1.2,'At least 20% planning headroom','Measure payload, logs, indexes and growth.'),
 q('P01','Performance','Retained PACS and portal survive 6× peak',c.peak>=BRIEF.peak&&c.pacsPeak>=c.peak&&c.portalMax>=portalNeed&&c.autoscale&&c.vendorGate,'Reserved quota, queue throughput and autoscale','Run end-to-end peak / failover load test.'),
 q('O01','Operations','24/7 response and recovery',c.cover&&c.monitor&&c.restoreDrill&&ops<=BRIEF.capacity,'Continuous alerts, duty rota and drills; modeled planning load','Confirm staffing, escalation drill and monthly SLO.'),
 q('O02','Operations','MFA and least privilege',c.mfa&&c.pim&&c.review,'MFA, JIT, separate recovery identities and quarterly review','Validate policies, break-glass tests and access review.')
 ];
 const requirements=[
 q('C01','Requirements','PACS fixed endpoint retained',c.vendorGate,'Retain local receiver; HA conditional on vendor acceptance','Vendor certification.'),
 q('C02','Requirements','Migration order preserved',true,'PACS → patient administration → portal','Dependency and acceptance gate review.'),
 q('C03','Requirements','Ireland-only patient data',c.dualSite&&c.separation&&c.privateNet,'All primary, recovery, backup and management placements within Ireland','Confirm supplier locations, support access and metadata/log routes.'),
 q('C04','Requirements','Image and referral separation',c.separation&&c.archiveGB>=BRIEF.archiveGB*1.03,'Distinct namespaces, policies and ≥3% sizing reserve','Validate actual referral volume and retention.'),
 q('C05','Requirements','Recovery and peak targets',checks.filter(x=>['Reliability','Performance'].includes(x.pillar)).every(x=>x.pass),'1 h clinical RPO, 4 h portal RPO, <=4 h critical RTO design; 6× peak','Measured recovery and load results.'),
 q('C06','Requirements','Recurring budget ≤ €10,250',costs.total<=c.budget&&costs.total<=BRIEF.budget,'Bottom-up estimate with contingency; original tariff model unavailable','Procurement quotation and committed capacity.'),
 q('C07','Requirements','99.9% portal availability planning',c.dualSite&&c.cover&&c.monitor&&c.failoverMin<=43.2&&c.restoreDrill,'30-day month has 43.2 minutes downtime; 730h average has 43.8 minutes','Measure actual SLI/SLO; one event can consume error budget.')
 ];
 const pillars=['Security','Reliability','Performance','Cost','Operations','Sustainability'].map(name=>{let related=checks.filter(x=>x.pillar===name);
   let pass=related.length?related.every(x=>x.pass):name==='Cost'?requirements[5].pass:c.autoscale&&c.retention&&c.portalBase<=4&&c.portalMax<=Math.max(12,c.portalBase*c.peak*1.5);
   if(name==='Reliability')pass=pass&&c.dualSite&&c.immutable&&c.restoreDrill&&c.failoverMin<=240;
   if(name==='Operations')pass=pass&&requirements[6].pass;
   return {name,pass,passed:related.filter(x=>x.pass).length,total:related.length};
 });
 return {costs,ops,portalNeed,checks,requirements,pillars,passed:checks.filter(x=>x.pass).length,reqPassed:requirements.filter(x=>x.pass).length,pillarPassed:pillars.filter(x=>x.pass).length,availabilityBudget:30*24*60*(1-BRIEF.availability/100)};
 }
function scenario(id,c=DEFAULT){let a=assess(c);const check=keys=>keys.every(k=>a.checks.find(x=>x.id===k)?.pass);
 const result=(title,pass,steps,limit)=>({title,pass,steps,limit});
 switch(id){
 case 'normal':return result('Ordinary operating day',check(['S10','S15','R05','R06','O02']),[['Ingress','Traffic enters inspected public gateway; all workload tiers remain private.'],['Dependency','Portal reads patient SQL and approved image references; DICOM receives locally.'],['Control','Service probes, audit and backup health remain monitored.']], 'Normal availability still requires longitudinal measurement.');
 case 'peak':return result('Monday referral surge',check(['P01','R06']),[['Demand',c.peak+'× baseline; '+a.portalNeed+' compute instances required, '+c.portalMax+' available per site.'],['Scale','PACS engineered capacity '+c.pacsPeak+'×; queue and reserved quota absorb bursts.'],['Release','Scale down after peak; retain minimum HA footprint.']], 'Load and queue assumptions are not measured throughput.');
 case 'region':return result('Loss of primary cloud domain',check(['R01','R02','R03','R04','R05','R06','O01','S11','S12'])&&c.failoverMin<=43.2,[['Detect','Health checks trigger escalation; fence primary SQL writer.'],['Recover','Promote Irish standby; route to warm gateway and portal; use pre-seeded archive.'],['Validate','Planning: '+c.failoverMin+' min portal recovery; '+c.pacsRestoreMin+' min PACS recovery; '+c.lagMin+' min replica lag.']], 'Independent Irish site, routing and failover must be tested. Does not cover simultaneous site loss. Availability target is not a guarantee.');
 case 'audit':return result('Regulatory evidence request',check(['S01','S02','S03','S04','S05','S12','O02'])&&c.dualSite&&c.separation,[['Inventory','Identify each data class, stores, backup copies and approved locations.'],['Access','Export approved named roles, access review records, key controls and logging.'],['Evidence','Show retention policy, restore drill, contract/DPA and residency evidence.']], 'Illustrative audit response only; not a legal compliance certification.');
 case 'egress':return result('Unapproved external transfer',check(['S06','S07','S08','S09','S15','O02'])&&c.cover,[['Request','A fictional user attempts a transfer to an unapproved external destination.'],['Policy',c.egress&&c.privateNet?'Destination denied by modeled allowlist.':'Transfer boundary not established; investigate as critical gap.'],['Respond',c.monitor&&c.cover?'Log the policy event; alert duty owner, preserve evidence and assess notification obligations.':'Continuous detection / response is missing.']], 'A deny rule models this route only. It cannot prove all exfiltration paths are prevented.');
 default:throw new Error('Unknown scenario');}}
function transferHours(gbps,efficiency=.7){return BRIEF.archiveGB*8/(gbps*efficiency*3600);}
return {BRIEF,DEFAULT,SITES,DATA,PHASES,APPRAISALS,cost,assess,scenario,transferHours};
});
