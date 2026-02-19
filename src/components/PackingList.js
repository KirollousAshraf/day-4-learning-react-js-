import { useState } from "react";
import Item from "./Item";

export default function PackingList({ items, onDeleteItems, onToggleItems, onDeleteAllItems }) {
    // انا بعمل state لفكرة sorted items اني user يختار option معين من 3 اللي موجودين تحت دول فربط ال state ب element input فاضل اني لما اضعظ علي اي واحد من options
    // يتنفذ
    const [sortBy, setSortBy] = useState('input');

    let sortedItems; // انا عملت variable ده علشان اعمل derived state بمعني اني مش لازم اعمل state لكل sort لا الاحسن انك تشتغل dervied state 

    if (sortBy === 'input') {
        // 1) انا هنا عملت condition بيقولي لوا sortby===input فخلي sortedItems تشيل values اللي هيدخل ال user
        sortedItems = items;
    }

    if (sortBy === 'description') {
        // 2) الفكرة هنا انك عايز ترتب علي حسب الحروف فانت محتاج تستخدم sort علشان ترتب بس في مشكلة اني sort بتعدل علي نفس array وانت محتاج تخود نسخة وبعد كده 
        // تعدل عليها عادي فانت الاول استخدم slice لية علشان تخود نسخة وبعد كده استخدم sort عندك method اسمها localeCompare() بتخليني ارتب علي حسب الحروب الابجدية
        sortedItems = items.slice().sort((a, b) => a.description.localeCompare(b.description));
    }

    if (sortBy === 'packed') {
        // 3) هنا نفس الفكرة اللي فوق بس الفكرة اني packed بترجع true او false فانت محتاج method تغير true او false الي 0او 1 Number()
        sortedItems = items.slice().sort((a, b) => Number(a.packed) - Number(b.packed));
    }

    return <div className="list">
        <ul>
            {sortedItems.map(item => <Item item={item} key={item.id} onDeleteItems={onDeleteItems} onToggleItems={onToggleItems} />)}
        </ul>

        <div className="actions">
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value='input'>Sort by input order</option>
                <option value='description'>Sort by description order</option>
                <option value='packed'>Sort by packed order</option>
            </select>


            <button onClick={onDeleteAllItems}>Clear List</button>
        </div>

    </div>;
}
