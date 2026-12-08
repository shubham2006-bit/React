import React from 'react'
import {Bookmark} from 'lucide-react'
 const card = (props) => {
    // console.log(props.companyName)
  return (
        <div className="card">
                <div className="top">
            <img src={props.logo} alt="" />
            <button>Save <Bookmark className='bookmark' size={14}/> </button>
                </div>
                <div className="center">
                <h3>{props.companyName} <span>{props.datePost}</span></h3>
                <h2>{props.post}</h2>
                <div className='Extrapart'>
                    <h4 className='pt'>{props.tag1}</h4>
                    <h4 className='sl'>{props.tag2}</h4>
                </div>
                </div>
                <div className="bottom">
                    <div>
                        <h3>{props.pay}</h3>
                        <p>{props.location}</p>
                    </div>
                    <button className='an'>Apply Now</button>
                </div>
        </div>
  )
}

export default card
