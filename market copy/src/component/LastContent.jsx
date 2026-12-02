import React from 'react'
import lastbg from '../image/lastbg.png'
import lastimg from '../image/lastimg.png'
function LastContent() {
  return (
    <div>
      <div className="lastbg" style={{backgroundImage:`url(${lastbg})`}}>
<div className="wrapperd">
    <div className="imgd">
        <img src={lastimg} alt="" />
    </div>
    <div className="contentd">
<h4>About the design</h4>
<p>Convallis ac faucibus maecenas blandit elit. Placerat tellus fermentum in amet ac vitae, justo, pellentesque. Diam massa neque, blandit proin dapibus nec.



Lorem ipsum dolor sit amet, convallis ac faucibus maecenas blandit elit. Placerat tellus fermentum in amet ac vitae, justo, pellentesque. Diam massa neque, blandit proin dapibus nec.</p>


    </div>
</div>
</div>
    </div>
  )
}

export default LastContent
