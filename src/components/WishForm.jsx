import { useState, useEffect } from "react"
import { useWishContext } from "../context/Wish.context"
import { useNavigate, useLocation } from "react-router-dom"
import Card from "./ui/Card"
import Input from "./ui/Input"
import TextArea from "./ui/textArea"
import { FaPlus } from "react-icons/fa6"
import Button from "./ui/Button"
import Modal from "./ui/Modal"

function WishForm() {
    const location = useLocation()
    const templateWish = location.state?.wish || {}

    const { createWish, categories, frequencies } = useWishContext()
    const navigate = useNavigate()

    const [title, setTitle] = useState(templateWish.title || "")
    const [image, setImage] = useState(templateWish.image || "")
    const [category, setCategory] = useState(templateWish.category || "")
    const [description, setDescription] = useState(templateWish.description || "")
    const [habitTitle, setHabitTitle] = useState("")
    const [habitFrequency, setHabitFrequency] = useState("")
    const [habitTarget, setHabitTarget] = useState("")
    const [habits, setHabits] = useState(
      templateWish.habits ||
      (templateWish.habit
        ? [{ title: templateWish.habit, frequency: templateWish.frequency || "", target: Number(templateWish.target) || "" }]
        : [])
    )
    const [frequency, setFrequency] = useState(templateWish.frequency || "")
    const [target, setTarget] = useState(templateWish.target || "")
    const [showModal, setShowModal] = useState(false)

const resetForm = () => {
        setTitle("")
        setImage("")
        setCategory("")
        setDescription("")
        setHabitTitle("")
        setHabitFrequency("")
        setHabitTarget("")
        setHabits([])
        setFrequency("")
        setTarget("")
    }
/* 
    const showModalHandler = (e) => {
        setShowModal((current) => !current)
    } */

    const addHabit = () => {
        if (!habitTitle.trim() || !habitFrequency || !habitTarget) return
        setHabits((current) => [
            ...current,
            {
                title: habitTitle.trim(),
                frequency: habitFrequency,
                target: Number(habitTarget),
            },
        ])
        setHabitTitle("")
        setHabitFrequency("")
        setHabitTarget("")
    }


    useEffect(() => {
      console.log(title,image,category,description,frequency,target,habits)  
    },[title,image,category,description,frequency,target,habits])
    const removeHabit = (index) => {
        setHabits((current) => current.filter((_, idx) => idx !== index))
    }

    const handleSubmit = async (event) => {
        event.preventDefault()
        const wishData = { title, image, category, description, habits }
        if (frequency) wishData.frequency = frequency
        if (target) wishData.target = Number(target)
            await createWish(wishData)
        console.log("submit", wishData)
        resetForm()
        navigate("/wishes")
    }




    return (
        <div className="flex justify-center items-center h-screen w-1/2">
        <Card>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

            <div>
                 <button type="button" onClick={() => navigate("/")}>Back</button>
            </div>
            
            <div>
                <Input type="text"
                    placeholder="e.g. Read 10 books"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}>Wish Title </Input>
                
            </div>

            <div>
                <Input
                    type="text"
                    placeholder="Paste an image URL"
                    value={image}
                    onChange={(event) => setImage(event.target.value)}
                >Image URL</Input>
            </div>
            
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Category</label>
                <select
                    className="w-full bg-almond-silk h-12 px-4 rounded-5 text-sm focus:outline-none"
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                >
                    <option value="">Select a category</option>
                    {categories.map((categoryOption) => (
                        <option key={categoryOption} value={categoryOption}>{categoryOption}</option>
                    ))}
                </select>
            </div>

            <div>
                <TextArea
                    placeholder="Describe your wish..."
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                >Describe your wish</TextArea>
            </div>

            <div className="space-y-3">
                <div className="flex items-center justify-between">
                    <label className="text-base font-semibold">Habits</label>
                    <button
                        type="button"
                        onClick={()=>(setShowModal((current) => !current))}
                        className="inline-flex items-center gap-2 rounded-5 bg-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-300"
                    >
                        <FaPlus />
                        Add habit
                    </button>
                    
                </div><Modal show={showModal}>
                        <div className="flex gap-3 flex-col">
                    <Input
                        type="text"
                        placeholder="Habit title"
                        value={habitTitle}
                        onChange={(event) => setHabitTitle(event.target.value)}
                    >Title</Input>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Frequency</label>
                        <select
                            className="w-full bg-almond-silk h-12 px-4 rounded-5 text-sm focus:outline-none"
                            value={habitFrequency}
                            onChange={(event) => setHabitFrequency(event.target.value)}
                        >
                            <option value="">Select frequency</option>
                            <option value="Daily">Daily</option>
                            <option value="Weekly">Weekly</option>
                            <option value="Monthly">Monthly</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 mb-2">Target</label>
                        <input
                            type="number"
                            min="1"
                            className="w-full bg-almond-silk h-12 px-4 rounded-5 text-sm focus:outline-none"
                            placeholder="Times"
                            value={habitTarget}
                            onChange={(event) => setHabitTarget(event.target.value)}
                        />
                    </div>

                    
                </div>
                    <button
                        type="button"
                        onClick={addHabit}
                        className="mt-4 inline-flex items-center gap-2 rounded-5 bg-slate-200 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-300"
                    >
                        <FaPlus />
                        Add habit
                    </button>
                    </Modal>

                

                {habits.length > 0 && (
                    <ul className="space-y-2">
                        {habits.map((habitItem, index) => (
                            <li key={`${habitItem.title}-${index}`} className="flex items-center justify-between rounded-4 bg-slate-50 p-3">
                                <div>
                                    <p className="font-semibold">{habitItem.title}</p>
                                    <p className="text-xs text-slate-500">{habitItem.frequency} · {habitItem.target} times</p>
                                </div>
                                <button
                                    type="button"
                                    className="text-sm text-red-600 hover:text-red-800"
                                    onClick={() => removeHabit(index)}
                                >
                                    Remove
                                </button>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            

            <div className="flex flex-row justify-between">
                <div>
                       <button type ="submit" >Create Wish </button>
                </div>
                <div>
                    <Button type ="button" onClick={resetForm} >Cancel </Button>
                </div>
            </div>

            
           
            
            
            </form>
       </Card>
       </div>
    );
}

export default WishForm;
