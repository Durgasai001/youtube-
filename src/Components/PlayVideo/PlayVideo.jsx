import React, { useEffect, useState } from 'react'
import "./PlayVideo.css"
import video1 from "../../assets/video.mp4"
import like from  "../../assets/like.png"
import dislike from  "../../assets/dislike.png"
import share from "../../assets/share.png"
import save from "../../assets/save.png"
import jack from "../../assets/jack.png"
import user_profile from "../../assets/user_profile.jpg"
import { API_DATA, value_converter } from '../.././utils/data'
import { useParams } from 'react-router-dom'

const PlayVideo = () => {

   const {videoId} =useParams();
   const [apiData,setApiData]=useState(null);
   const [channelData,setChannelData]=useState(null);
   const [commentData,SetCommentData]=useState([]);

const fetchVideoData=async()=>{
   //fetch videos data
   const videoDetails_url=` https://youtube.googleapis.com/youtube/v3/videos?part=snippet%2CcontentDetails%2Cstatistics&id=${videoId}&key=${API_DATA}`
   await fetch(videoDetails_url).then(res=>res.json()).then(data=>{setApiData(data.items[0])});
}
 const fetchChannelData=async ()=>{
   const channelDetail_url =`https://youtube.googleapis.com/youtube/v3/channels?part=snippet%2CcontentDetails%2Cstatistics&id=${apiData.snippet.channelId}&key=${API_DATA}`
   await fetch(channelDetail_url).then(res=>res.json()).then(data=>{setChannelData(data.items[0])})

   const commentDetail_url=`https://youtube.googleapis.com/youtube/v3/commentThreads?part=snippet%2Creplies&videoId=${videoId}&key=${API_DATA}`
   await fetch(commentDetail_url).then(res=>res.json()).then(data=>SetCommentData(data.items))
}

useEffect(()=>{
 fetchVideoData();
},[videoId])


useEffect(()=>{
   fetchChannelData();
},[apiData])

  return (
    <div className='play-video'>
      <iframe  src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}  frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      {/*  <video src={video1} controls autoPlay muted></video>*/}
        <h3>{apiData?apiData.snippet.title:"title here"}</h3>
        <div className='play-video-info'>
            <p>{value_converter(apiData?apiData.statistics.viewCount:"16k")} Views &bull; 2 days ago</p>

            <div>
                <span><img src={like}/>{value_converter(apiData?apiData.statistics.likeCount:"155")}</span>
                  <span><img src={dislike}/></span>
               
                <span><img src={share}/>share</span>

                <span><img src={save}/>save</span>

            </div>
        </div>
        <hr/>
        <div className='publisher'>
            <img src={channelData?channelData.snippet.thumbnails.default.url:""} alt=""/>
            <div>
                <p>{apiData?apiData.snippet.channelTitle:"title here"}</p>
                <span>{value_converter(channelData?channelData.statistics.subscriberCount:"1M")} Subscribers</span>
            </div>
            <button>Subscribe</button>
        </div>
        <div className='vid-dscrptn'>
           <p>{apiData?apiData.snippet.description.slice(0,250):"Description here"}</p>
             <hr/>
             <h4>{value_converter(apiData?apiData.statistics.commentCount:"20 Comments")}</h4>
            
             {commentData.map((item)=>{
               return(
                    <div className='comment'>
                <img src={item.snippet.topLevelComment.snippet.authorProfileImageUrl} />
                <div>
                    <h3>{item.snippet.topLevelComment.snippet.authorDisplayName}<span>1 day ago</span></h3>
                    <p>{item.snippet.topLevelComment.snippet.textDisplay}</p>
                         <div className='comment-action'>
                            <img src={like} />
                            <span>{value_converter(item.snippet.topLevelComment.snippet.likeCount)}</span>
                            <img src={dislike} />
                         </div>
                </div>
             </div>

               )
             })}
           
           

        </div>
    </div>
  )

}  

export default PlayVideo
