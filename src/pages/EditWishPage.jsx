import WishForm from "../components/WishForm";
import {useState, useEffect} from "react";
import {useWishContext} from "../context/Wish.context";
import {useParams, useNavigate} from "react-router-dom";

function EditWishPage (){
    const{wishes, updateWish, categories, frequencies} =useWishContext();
    const navigate = useNavigate ();
    const {id} =useParams();

    const [title, setTitle] = useState("");
    const [image, setImage] = useState("");
    const [category,setCategory] = useState("");
    const [description, setDescription] = useState("");
    const [habit, setHabit] = useState("");
    const [frequency, setFrequency] = useState("");
    const [target, setTarget] = useState("");

    useEffect (() => {
        if (wishes) {
            const wish =wishes.find((wish) => wish.id === id);
            if (wish) {
                setTitle (wish.title);
                setImage(wish.image);
                setCategory(wish.category);
                setDescription(wish.description);
                setHabit(wish.habit);
                setFrequency(wish.frequency);
                setTarget(wish.target);
            }
        }
    }, [wishes, id]);

    const handleSubmit =async (event) => {
        event.preventDefault();
        await updateWish (id,{title,image,category, description, habit, frequency, target});
        navigate("/wishes");
    };

    return (

        <form onSubmit ={handleSubmit}>

            <div>
                 <button type ="button" onClick={() => navigate("/wishes")} >Back </button>
            </div>
            
            <div>
                <label> Wish Title </label>
                <input
                    type="text"
                    value={title}
                    onChange={(event) => setTitle(event.target.value)} />
            </div>

            <div>
                <label> Image URL </label>
                <input
                    type="text"
                    value={image}
                    onChange={(event) => setImage(event.target.value)} />
            </div>
            
            <div>
                <label> Category </label>
                <select 
                    
                    value={category}
                    onChange={(event) => setCategory(event.target.value)} 
                    >
                        <option value="">Select a category </option>
                        {categories.map ((category) => (
                            <option key={category} value= {category}> {category}</option>
                        ))}
                </select>
            </div> 

            <div>
                <label> Description </label>
                <textarea
                    value={description}
                    onChange={(event) => setDescription(event.target.value)} />
                    
            </div>

            <div>
                <label> Habit </label>
                <textarea
                    value={habit}
                    onChange={(event) => setHabit(event.target.value)} />
                    
            </div>

            <div>
                <label> Frequency </label>
                <select
                    
                    value={frequency}
                    onChange={(event) => setFrequency(event.target.value)} 
                    
                    >
                        <option value =""> Select a habit frequency</option>
                        {frequencies.map ((frequency) => (
                            <option key={frequency} value={frequency} > {frequency} </option>
                            ))}
                            </select>            
            </div> 
            <div>
                <label> Target (number of times to completiion)</label>
                <input
                    type="number"
                    placeholder="e.g. 14 times" /* amount of times to complete wish */
                    value={target}
                    onChange={(event) => setTarget(event.target.value)} />
            </div> 

            <div>
                   <button type ="submit" > Save Changes </button>
                   <button type ="button" onClick={() => navigate("/wishes")} >Back </button>
            </div>
            
            </form>
        
    );
}

export default EditWishPage;
