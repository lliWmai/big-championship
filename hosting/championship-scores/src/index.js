const cast = new Set(["aaron-taylor-johnson","adam-sandler","adriano-celentano","adrien-brody","al-pacino","alain-delon","alan-rickman","andrew-garfield","andy-serkis","anthony-hopkins","antonio-banderas","arnold-schwarzenegger","ben-affleck","ben-stiller","benedict-cumberbatch","bill-murray","brad-pitt","bradley-cooper","brendan-fraser","bruce-willis","channing-tatum","charlie-hunnam","chris-evans","chris-hemsworth","chris-pratt","christian-bale","christoph-waltz","cillian-murphy","colin-farrell","daniel-craig","daniel-radcliffe","denzel-washington","dev-patel","dwayne-johnson","ed-harris","eddie-murphy","edward-norton","elijah-wood","ethan-hawke","ewan-mcgregor","gary-oldman","george-clooney","gerard-butler","harrison-ford","heath-ledger","henry-cavill","hugh-grant","hugh-jackman","j-k-simmons","jack-nicholson","jackie-chan","jake-gyllenhaal","james-marsden","james-mcavoy","jamie-foxx","jason-momoa","jason-statham","javier-bardem","jean-reno","jeremy-renner","jim-carrey","joaquin-phoenix","john-travolta","johnny-depp","jonah-hill","joseph-gordon-levitt","josh-brolin","josh-hutcherson","jude-law","keanu-reeves","ken-watanabe","kevin-hart","leonardo-dicaprio","liam-neeson","mads-mikkelsen","mark-ruffalo","mark-wahlberg","marlon-brando","martin-freeman","matt-damon","matthew-mcconaughey","michael-b-jordan","michael-caine","michael-douglas","michael-fassbender","michael-keaton","miles-teller","morgan-freeman","nicolas-cage","omar-sy","orlando-bloom","oscar-isaac","owen-wilson","paul-rudd","paul-walker","ralph-fiennes","rami-malek","richard-gere","robert-de-niro","robert-downey-jr","robert-pattinson","robert-redford","robin-williams","russell-crowe","ryan-gosling","ryan-reynolds","sam-worthington","samuel-l-jackson","sean-bean","sebastian-stan","simon-pegg","steve-carell","sylvester-stallone","timothee-chalamet","tobey-maguire","tom-cruise","tom-hanks","tom-hardy","tom-hiddleston","tom-holland","tommy-lee-jones","val-kilmer","vin-diesel","vince-vaughn","will-smith","willem-dafoe","woody-harrelson","zach-galifianakis"]);
const actresses = new Set(["alicia-silverstone","alicia-vikander","amanda-seyfried","amy-adams","ana-de-armas","angelina-jolie","anna-kendrick","anne-hathaway","anya-taylor-joy","audrey-hepburn","blake-lively","brie-larson","brooke-shields","cameron-diaz","carrie-anne-moss","cate-blanchett","catherine-zeta-jones","charlize-theron","cher","chloe-grace-moretz","christina-ricci","courteney-cox","daisy-edgar-jones","daisy-ridley","dakota-fanning","dakota-johnson","demi-moore","drew-barrymore","eiza-gonzalez","elizabeth-olsen","elizabeth-taylor","elle-fanning","emilia-clarke","emily-blunt","emma-stone","emma-thompson","emma-watson","eva-green","evangeline-lilly","florence-pugh","gal-gadot","gemma-arterton","gwyneth-paltrow","hailee-steinfeld","halle-berry","hayley-atwell","helena-bonham-carter","hilary-duff","isla-fisher","jenna-coleman","jenna-ortega","jennifer-aniston","jennifer-connelly","jennifer-garner","jennifer-lawrence","jennifer-lopez","jennifer-love-hewitt","jessica-alba","jessica-chastain","jodie-foster","julia-roberts","julianne-moore","karen-gillan","kate-beckinsale","kate-winslet","katherine-heigl","kaya-scodelario","keira-knightley","kiernan-shipka","kirsten-dunst","kristen-stewart","lauren-graham","leighton-meester","lena-headey","lily-collins","lily-james","lindsay-lohan","liv-tyler","lucy-liu","margaret-qualley","margot-robbie","marilyn-monroe","marion-cotillard","marisa-tomei","meg-ryan","megan-fox","meryl-streep","michelle-monaghan","michelle-pfeiffer","michelle-rodriguez","michelle-yeoh","mila-kunis","milla-jovovich","millie-bobby-brown","monica-bellucci","naomi-watts","natalie-dormer","natalie-portman","nina-dobrev","penelope-cruz","priyanka-chopra","rachel-mcadams","rachel-weisz","rebecca-ferguson","reese-witherspoon","rosamund-pike","rose-byrne","rose-mcgowan","sadie-sink","salma-hayek","sandra-bullock","saoirse-ronan","scarlett-johansson","sharon-stone","sigourney-weaver","sophie-marceau","sophie-turner","sydney-sweeney","tessa-thompson","thandiwe-newton","tilda-swinton","uma-thurman","vanessa-hudgens","vanessa-kirby","winona-ryder","zendaya","zoe-saldana","zooey-deschanel"]);
const headers = {'Content-Type':'application/json','Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'GET, POST, OPTIONS','Access-Control-Allow-Headers':'Content-Type','Cache-Control':'no-store'};
const reply = (body,status=200) => new Response(JSON.stringify(body),{status,headers});

function tally(record, field) {
  const {seed,votes,id} = record || {};
  if (typeof id !== 'string' || !/^[a-f0-9]{32}$/.test(id) || !Array.isArray(seed) || !Array.isArray(votes)) return null;
  if (![2,4,8,16,32,64,128].includes(seed.length) || new Set(seed).size !== seed.length ||
      !seed.every(actor=>field.has(actor)) || votes.length !== seed.length-1) return null;
  const points = Object.fromEntries(seed.map(actor=>[actor,0]));
  let round=seed, cursor=0;
  while (round.length>1) {
    const winners=[];
    for (let i=0;i<round.length;i+=2) {
      const actor=votes[cursor++];
      if (actor!==round[i] && actor!==round[i+1]) return null;
      points[actor]++;
      winners.push(actor);
    }
    round=winners;
  }
  return points;
}

export default {
  async fetch(request,env) {
    const path = new URL(request.url).pathname;
    const female = path === '/rankings/actresses';
    if (!female && path !== '/rankings') return reply({error:'Not found'},404);
    if (request.method==='OPTIONS') return new Response(null,{status:204,headers});
    if (request.method==='GET') {
      const result=await env.DB.prepare('SELECT j.key AS actor, SUM(j.value) AS points FROM championships, json_each(championships.points) j WHERE (substr(championships.id,1,8) = ?) = ? GROUP BY j.key').bind('actress:',female ? 1 : 0).all();
      return reply({points:Object.fromEntries(result.results.map(row=>[row.actor,row.points]))});
    }
    if (request.method!=='POST') return reply({error:'Method not allowed'},405);
    if (!request.headers.get('Content-Type')?.startsWith('application/json')) return reply({error:'Expected JSON'},415);
    if (Number(request.headers.get('Content-Length'))>16384) return reply({error:'Too large'},413);
    let record;
    try {
      const reader=request.body.getReader(),decoder=new TextDecoder();let text='',size=0;
      while(true){const {done,value}=await reader.read();if(done)break;size+=value.byteLength;if(size>16384){await reader.cancel();return reply({error:'Too large'},413)}text+=decoder.decode(value,{stream:true})}
      record=JSON.parse(text+decoder.decode());
    } catch {return reply({error:'Invalid JSON'},400)}
    const points=tally(record,female ? actresses : cast);
    if (!points) return reply({error:'Invalid tournament'},400);
    await env.DB.prepare('INSERT INTO championships(id,points) VALUES (?,?) ON CONFLICT(id) DO NOTHING').bind((female ? 'actress:' : '')+record.id,JSON.stringify(points)).run();
    return reply({accepted:true});
  }
};
