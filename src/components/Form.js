import { useState } from "react";
export default function Form({ onAddItems }) {
    const [description, setDescription] = useState("");
    const [quantity, setQuantity] = useState(1);

    // انا هنا عملت state جديدة علشان انا عايز اعرض لل user data بتاعتو لما يدوس علي زرار add
    // const [items, setItems] = useState([]);

    // انا هنا بعمل update لل state بتاعت data اللي هتتعرض لل user
    // function handleAddItems(item) {
    //   setItems(items => [...items, item]); // انا هنا كده عملت array بيكون شايل data جديدة مع data قديمة وفانا عرفت اغير في content بتاعي فهحيصل re-render component
    //   // setItems(items => items.push(item)); // احنا لما بنستخدم push ال state مش بيقرا اني حصل تغير فيها فمش بيحصل re-render component في ده غلط
    // }


    function handleSubmit(e) {
        e.preventDefault();
        if (!description) return; // انا هو عملت guard class وهو اني لوا مش حاطط value في input ميعملش حاجة 

        const newItem = {
            description,
            quantity,
            packed: false,
            id: Date.now(),
        };
        console.log(newItem);

        onAddItems(newItem); // انا هنا call لل function بتاعت addnewitem لسة في مشكلة انك مش بتعرض data لل user 

        // انا هنا برجع state لل initial values بتاعتها
        setDescription("");
        setQuantity(1);
    }

    return <form className="add-form " onSubmit={handleSubmit}>
        <h3>What do you need for your 😍 trip?</h3>
        <select value={quantity} onChange={(e) => setQuantity(Number(e.target.value))}>
            {Array.from({ length: 20 }, (_, i) => i + 1).map(num => <option value={num} key={num}>{num}</option>)}
        </select>
        <input type="text" placeholder="Item..." value={description} onChange={(e) => setDescription(e.target.value)} />
        <button>Add</button>
    </form>
}