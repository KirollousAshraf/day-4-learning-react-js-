export default function Stats({ items }) {
    //  انا استخدمت حاجة اسمها لوا انت فاكر early return يعني اني بظهر return لحاجة بدل component اساسي فانا هنا لوا مش مدخل items ده يظهر
    if (!items.length) return <p className="stats">
        <em>Start adding some items to your packing list 🚀</em>
    </p>;

    // derived state 
    const numItems = items.length; // انا هنا كده بحسب items اللي user بيكتبها 
    const numPacked = items.filter(item => item.packed).length; // انا هنا بعمل اني لوا عملت packed لحاجة معينة يعد علي حاجة اللي معمولها packed و هكذا
    const percentage = Math.round((numPacked / numItems) * 100);

    // هو هنا استخدم condition rendering علشان يعرض message معينة لما بتكون percentage=100 
    return <footer className="stats"> <em>
        {percentage === 100 ?
            'You got everything! Ready to go ✈' :
            `💼 You have ${numItems} items on your list, and you already packed ${numPacked} (${percentage}%)`}
    </em></footer>;
}
