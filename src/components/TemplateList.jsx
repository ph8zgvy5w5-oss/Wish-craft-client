
import { useNavigate } from "react-router-dom"
import WishCard from "./WishCard"
import { FaPlus } from "react-icons/fa6"

export default function TemplateList() {
  const navigate = useNavigate()

const templates = [
{
title: "Build a SaaS Product",
image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=600",
category: "Tech",
description: "Launch a full-stack software application that helps people solve a real-world problem.",
habit: "Brainstorm ideas and create a plan to execute the goal.",
frequency: "Daily",
target: "14",
id: "wish_003"
},
{
title: "Master the Handstand",
image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600",
category: "Wellness",
description: "Hold a solid, freestanding handstand for 30 seconds with perfect form.",
habit: "Practice exercises focused on balance and strength.",
frequency: "Daily",
target: "14",
id: "wish_004"
},
{
title: "Perform Stand-up Comedy",
image: "https://i.pinimg.com/1200x/03/a2/45/03a245cca57f349bcfb37b59f357ffcb.jpg",
category: "Creativity",
description: "Write a 5-minute sketch and perform it live on stage during an open mic night.",
habit: "Practice sketch to get more comfortable with public speaking",
frequency: "Weekly",
target: "2",
id: "wish_006"
},
{
title: "Deep Meditation Retreat",
image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=600",
category: "Wellness",
description: "Attend a 3-day silent mindfulness retreat to reconnect with inner peace.",
habit: "Meditate everyday",
frequency: "Daily",
target: "3",
id: "wish_007"
},
{
title: "Speak at a Tech Conference",
image: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=600",
category: "Tech",
description: "Give a presentation about modern front-end engineering in front of an audience of developers.",
habit: "Prepare presentation materials",
frequency: "Daily",
target: "7",
id: "wish_008"
},
{
title: "Read 24 books",
image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600",
category: "Personal Growth",
description: "Read more books to expand my knowledge and vocabulary.",
habit: "Read at least 10 pages a day",
frequency: "Daily",
target: "24",
id: "nZl7SZz"
},
{
title: " Redecorate my Home",
image: "https://i.pinimg.com/1200x/6f/c0/9c/6fc09ca992f7e0ac28611f1344f337ee.jpg",
category: "Lifestyle",
description: "Elevate your living space to make it cosy and inspiring.",
habit: "Buy decorative items",
frequency: "Weekly",
target: "8",
id: "929rpJU"
},
{
title: "Visit Japan",
image: "https://images.unsplash.com/photo-1528164344705-47542687000d?q=80&w=2984&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
category: "Travel",
description: "Explore Tokyo, Kyoto and experience Japanese culture.",
habit: "Research travel and cultural itineraries",
frequency: "Monthly",
target: "10",
id: "vLHlUlH"
},
{
title: "Learn Spanish ",
image: "https://i.pinimg.com/736x/9f/7e/e1/9f7ee16bf7891a13d14bdb8117b83a87.jpg",
category: "Learning",
description: "Reach conversational level to be able to converse with natives.",
habit: "Practice Spanish every day",
frequency: "Daily",
target: "14",
id: "kw8X-F9"
},
{
title: "Save 5k for investments",
image: "https://i.pinimg.com/1200x/bd/6c/5f/bd6c5f54719438d80df5a7f613bff253.jpg",
category: "Finance",
description: "Put aside money every month to invest in stocks, crypto etc",
habit: "Put aside $500 every month",
frequency: "Monthly",
target: "12",
id: "1FXVg5I"
},
{
title: "Plan a trip with friends",
image: "https://i.pinimg.com/1200x/5b/b2/f8/5bb2f8bdb4bb2c8853d2fbb98a26eaa3.jpg",
category: "Travel",
description: "Spend summer at a dream destination with close friends ",
habit: "Look up possible destinations based on everyone's preferences",
frequency: "Weekly",
target: "4",
id: "Dkaq8fb"
},
{
title: "Transition to a new role",
image: "https://i.pinimg.com/736x/9d/2a/dc/9d2adcf666139dc8c56162e0740756f8.jpg",
category: "Career",
description: "Work towards a senior position at my company",
habit: "Do short courses to upscale skills",
frequency: "Daily",
target: "90",
id: "szCmfZM"
},
{
title: "Learn Watercolour Painting",
image: "https://i.pinimg.com/736x/21/e5/53/21e5535cf51036f3cc8a9db5c03cdf5d.jpg",
category: "Creativity",
description: "Master watercolour techniques and complete one painting per week",
habit: "Practice painting for 30 minutes",
frequency: "Daily",
target: "30",
id: "C_EXE6d"
},
{
title: "Run a 5k",
image: "https://i.pinimg.com/1200x/32/14/70/321470481acd1398bddd7f4574b0f0c3.jpg",
category: "Lifestyle",
description: "Train consistently to run a full 5K without stopping",
habit: "Go for a morning run 3 times a week ",
frequency: "Weekly",
target: "30",
id: "CQcImtC"
}
]

  return (
    <div className="max-w-7xl   w-full">
      <div className="text-font-serif max-w-7xl mx-auto px-4 py-3 mt-3 mb-3 bg-warm-sand  p-4 rounded-2 flex flex-row gap-4 items-center" >
           
   <button
                        type="button"
                        onClick={() => navigate("/create")}
                        className=" inline-flex items-center gap-2 rounded-5 bg-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-300"
                    >
                        <FaPlus />
                        Add habit
                    </button> <h5>or Choose one of our templates </h5>
 </div>
    
          <div className="grid grid-cols-3 gap-4" >
            {templates && templates.map(item => (
              <WishCard
                key={item.id || item._id}
                wish={item}
                link={null}
                actionLabel="Create Wish"
                onAction={() => navigate("/create", { state: { wish: item } })}
              />
            ))}
          </div>
        </div>
  )
}
