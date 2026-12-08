import React from 'react'
import Card from './component/card'
const App = () => {
  const jobopenings = [
  {
    brandlogo: "https://cdn.simpleicons.org/google",
    name: "Google",
    datePosted: "2 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$35/hour",
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://cdn.simpleicons.org/amazon",
    name: "Amazon",
    datePosted: "5 days ago",
    post: "Software Development",
    tag1: "Full Time",
    tag2: "Entry Level",
    pay: "$40/hour",
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://cdn.simpleicons.org/meta",
    name: "Meta",
    datePosted: "1 day ago",
    post: "React Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$38/hour",
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://cdn.simpleicons.org/apple",
    name: "Apple",
    datePosted: "3 days ago",
    post: "UI/UX Designer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$42/hour",
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://cdn.simpleicons.org/netflix",
    name: "Netflix",
    datePosted: "6 days ago",
    post: "Backend Developer",
    tag1: "Full Time",
    tag2: "Senior Level",
    pay: "$55/hour",
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://cdn.simpleicons.org/microsoft",
    name: "Microsoft",
    datePosted: "4 days ago",
    post: "Python Developer",
    tag1: "Part Time",
    tag2: "Junior Level",
    pay: "$36/hour",
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://cdn.simpleicons.org/nvidia",
    name: "NVIDIA",
    datePosted: "7 days ago",
    post: "AI/ML Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$50/hour",
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://cdn.simpleicons.org/adobe",
    name: "Adobe",
    datePosted: "2 days ago",
    post: "UI Developer",
    tag1: "Full Time",
    tag2: "Entry Level",
    pay: "$34/hour",
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://cdn.simpleicons.org/oracle",
    name: "Oracle",
    datePosted: "5 days ago",
    post: "Java Developer",
    tag1: "Full Time",
    tag2: "Junior Level",
    pay: "$39/hour",
    location: "Mumbai, India"
  },
  {
    brandlogo: "https://cdn.simpleicons.org/salesforce",
    name: "Salesforce",
    datePosted: "3 days ago",
    post: "Cloud Developer",
    tag1: "Part Time",
    tag2: "Mid Level",
    pay: "$45/hour",
    location: "Hyderbad, India"
  }
];
  return (
    <div className='parent'>
     {jobopenings.map(function(elem,idx){
        return <div key={idx} >
          <Card  logo={elem.brandlogo} companyName={elem.name} datePost={elem.datePosted} post={elem.post} tag1={elem.tag1} tag2={elem.tag2} pay={elem.pay} location={elem.location} />
        </div>
     })}
    </div>
  )
}

export default App