
import { Bookmark } from 'lucide-react'
const Card = (props) => {
    return (
        <div>

            <div className="card">

                <div className="front">

                    <div className="icon">

                        <img src={props.brandLogo} />

                    </div>

                    <button>Save <Bookmark className='bookmark' /></button>

                </div>

                <div className="middle">


                    <h3>{props.companyName}</h3>
                    <p className='tag'>{props.datePosted}</p>
                    <h2>{props.post}</h2>
                    <span className='batch-one' >{props.tag1}</span> <span className='batch-two'>{props.tag2}</span>

                </div>

                <div className='line'></div>

                <div className="last">

                    <div>
                        <h4>{props.pay}</h4>
                        <p>{props.location}</p>
                    </div>

                    <button className='apply' >Apply Now</button>

                </div>

            </div>

        </div>
    )
}

export default Card
