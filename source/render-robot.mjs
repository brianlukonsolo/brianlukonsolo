// Render the static card with the same template as the other projects.
// To render the animated card too, pass a folder of 400 lossless frames
// (0000.png to 0399.png, 50 fps, 1920 x 1000) from the studio orbit.
import {createRequire} from 'node:module'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {resolve,join} from 'node:path'
import {mkdtemp} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {execFileSync} from 'node:child_process'
const {chromium}=createRequire(import.meta.url)(process.env.PLAYWRIGHT_PATH||'playwright')
const root=fileURLToPath(new URL('../',import.meta.url)),frames=process.argv[2]
const project=process.argv[4]==='drone'?'drone':'robot'
const dir=await mkdtemp(join(tmpdir(),'robot-card-'))
const browser=await chromium.launch({channel:'chromium'})
const layer=join(dir,'frame.png')
try{
 const page=await browser.newPage({viewport:{width:1280,height:1180},deviceScaleFactor:2})
 await page.goto(pathToFileURL(join(root,'source/gallery.html')).href)
 const card=page.locator('#card-'+project)
 await page.evaluate(async()=>{await document.fonts.ready;await Promise.all(Array.from(document.images).map(i=>i.decode()))})
 await page.addStyleTag({content:'#card-robot{width:450px;height:315px;max-width:none;position:fixed;left:0;top:0;z-index:9}body{background:#0d1117}main>h1,.gallery-card:not(#card-robot),.gallery-note{display:none}#card-robot .cover-footer h2{font-size:17px;margin-bottom:12px}#card-robot .cover-footer{padding:13px 16px}#card-robot .open{font-size:14px}#card-robot .by{font-size:11px;right:15px;bottom:12px}'.replaceAll('#card-robot','#card-'+project)})
 await card.screenshot({path:join(root,'assets/gallery-'+project+'.png')})
 if(frames){
   await page.addStyleTag({content:'html,body,#card-robot,#card-robot .cover-art{background:transparent}#card-robot .cover-art img{visibility:hidden}#card-robot{box-shadow:0 0 0 20px #0d1117}'.replaceAll('#card-robot','#card-'+project)})
   await card.screenshot({path:layer,omitBackground:true})
 }
}finally{await browser.close()}
if(frames){
 const width=Number(process.argv[3]||400),height=width*.7
 const graph='[0:v]fps=25:round=up,scale=900:470:flags=lanczos,pad=900:630:0:0:color=0x0e151d[footage];[footage][1:v]overlay=0:0:format=rgb,scale='+width+':'+height+':flags=lanczos,split[card][p];[p]palettegen=stats_mode=full:reserve_transparent=1[pal];[card][pal]paletteuse=dither=bayer:bayer_scale=4:diff_mode=rectangle'
 execFileSync('ffmpeg',['-v','error','-framerate','50','-i',resolve(frames,'%04d.png'),'-i',layer,'-filter_complex',graph,'-loop','0','-y',join(root,'assets/gallery-'+project+'.gif')],{stdio:'inherit'})
}
