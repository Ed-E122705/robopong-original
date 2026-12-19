import { useRef, useState } from 'react'
import { ReportFigure } from './ReportMedia'
import { DemoButton } from './ui'
import './FullStackResults.css'

const media = {
  perception: new URL('./assets/full-stack/perception.webp', import.meta.url).href,
  pickup: new URL('./assets/full-stack/pickup.webp', import.meta.url).href,
  throwing: new URL('./assets/full-stack/throw.webp', import.meta.url).href,
}

const chapters = ['Setup', '01 · Bounced out', '04 · Tipped over', '07 · Bounced out', '09 · Stayed in', '12 · Bounced out', '14 · Stayed in']

function DemoReview() {
  const player = useRef<HTMLVideoElement>(null)
  const [chapter,setChapter] = useState(0)
  function select(index:number) {
    const video=player.current
    if (!video) return
    setChapter(index)
    video.currentTime=index ? 6.6+(index-1)*4 : 0
    void video.play().catch(()=>{})
  }
  return <div className="demo-review">
    <div className="demo-metrics"><div><strong>6/6</strong><span>Visible cup entries</span></div><div><strong>2/6</strong><span>Retained through end of clip</span></div></div>
    <p>Three balls bounced out and one tipped the cup and spilled. The footage does not always show which tag was commanded; these observations measure entry into a cup, not necessarily the intended one, and are not a controlled overall success rate.</p>
    <video ref={player} controls playsInline preload="metadata" aria-label="Six recorded demo throws with synchronized close-ups" src={new URL('./assets/full-stack/full.mp4',import.meta.url).href} onTimeUpdate={e=>setChapter(Math.max(0,Math.min(6,1+Math.floor((e.currentTarget.currentTime-6.6)/4))))}/>
    <div className="demo-chapters">{chapters.map((label,i)=><button key={label} aria-pressed={chapter===i} onClick={()=>select(i)}>{label}</button>)}</div>
  </div>
}

export function FullStackResults() {
  return <div className="full-stack-results">
    <p>To evaluate the performance of the integrated system, we conducted physical throwing experiments with cups at different positions within the robot's reachable workspace. We assessed whether target perception, trajectory generation, ball pickup, and throwing could operate together as a complete workflow.</p>

    <h3>Experimental demonstration</h3>
    <p>Each cup was accompanied by an ArUco marker. Once a target was selected, the robot performed the following sequence:</p>
    <ol>
      <li>Scan the workspace and estimate the position of the selected marker from multiple viewpoints.</li>
      <li>Determine a throwing trajectory based on the estimated target position.</li>
      <li>Retrieve the ball from a predefined pickup location.</li>
      <li>Execute the throwing trajectory and release the ball towards the target.</li>
    </ol>
    <div className="report-figure-grid full-stack-stills">
      <ReportFigure src={media.perception} alt="UR7e scanning its workspace to localize the selected marker" caption="Target perception and positioning."/>
      <ReportFigure src={media.pickup} alt="UR7e holding the orange ping-pong ball in its gripper" caption="Ball pickup and preparation."/>
      <ReportFigure src={media.throwing} alt="Orange ping-pong ball in flight towards the selected cup" caption="Target-directed throw."/>
    </div>

    <p>We tested the integrated system under three configurations:</p>
    <ul className="full-stack-configurations">
      <li><strong>Upper range limits:</strong> targets near the maximum achievable throwing distance.</li>
      <li><strong>Lower range limits:</strong> targets closer to the robot.</li>
      <li><strong>Varying target configurations:</strong> different cup locations and ArUco marker orientations.</li>
    </ul>

    <figure className="report-figure full-stack-demo">
      <DemoButton label="View Full Demo Video"/>
      <figcaption>Full stack demonstration, from target localization and ball retrieval to throws at varying target positions and marker orientations.</figcaption>
    </figure>

    <h3>Results and observations</h3>
    <DemoReview/>
    <p>The experiments demonstrated the integration of perception, motion planning, and throwing on the UR7e. Rather than relying on a single predetermined throwing trajectory, the system was able to adapt its throws based on the perceived location of the selected target.</p>
    <p>The demonstration showed the robot performing the complete workflow across different throwing distances, cup locations, and marker orientations. These results demonstrate the feasibility of combining vision-based target localization with optimized throwing trajectories to achieve target-directed robotic throwing.</p>
  </div>
}
