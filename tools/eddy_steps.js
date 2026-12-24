(async()=>{const {O,W,drain,go,talk,st,rest}=TX;
 const morning=async()=>{let n=0;await go('ed_lof');do{await rest()}while(rmPh()!==0&&n++<5)};
 for(let i=0;i<5&&!S.flags.ed_le_ox;i++){await go('ed_leuf');for(let k=0;k<200&&RM_OX.st!=='kudule';k++)await W(50);await talk('ed_leuf','ed_ox',/^Kuduley ti waka/,'ox')}st('ox');
 await talk('ed_leuf','ed_noon',null,'noon');st('noon won '+S.flags.ed_noon_won);
 await morning();await talk('ed_lafk','ed_boatman',/^Rangiantü mew küpaan/,'boatman');await go('ed_lof');await rest();await talk('ed_lafk','ed_boat',null,'boat');O('at '+P.x+','+P.y);
 await talk('ed_lafk','ed_papay',null,'papay');st('we '+S.flags.ed_we);await talk('ed_lafk','ed_boat2',/^seal$/,'seal');await talk('ed_lafk','ed_boat2',/^back$/,'back');
 await talk('ed_pilla','ed_kuse',/^Mülerkey/,'kuse');st('path');
 await talk('ed_pilla','ed_counter',null,'counter');st('counter '+S.flags.ed_counter_won);
 await morning();st('morning');
 await talk('ed_lof','ed_antu',/trawürkey/,'antu');await talk('ed_lof','ed_lonk',/trawüaiñ/,'lonko');await talk('ed_lof','ed_weav',/^Deumawey/,'weaver');await talk('ed_lof','ed_cook',/küpakey/,'cook');st('gathered');
 await rest();await rest();st('evening');await talk('ed_lof','ed_heart',null,'heart');await W(1500);await drain();
 O('done '+S.flags.ed_done+' at '+CUR+' guide '+JSON.stringify(guideTarget()));O(SAID.slice(-3).join(' || ').slice(0,300))})()
