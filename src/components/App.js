import { useState } from "react";
import Logo from "./Logo";
import Form from "./Form";
import PackingList from "./PackingList";
import Stats from "./Stats";
// const initialItems = [
//   { id: 1, description: "Passports", quantity: 2, packed: false },
//   { id: 2, description: "Socks", quantity: 12, packed: true },
//   { id: 3, description: "Charger", quantity: 2, packed: false },
// ];
// console.log(initialItems);

// انا هنا حجم components بقي كبيرة جدا فانت لازم تعمل كل component في file منفصل عن التاني فتعال نشوف ازاي
export default function App() {
  // انا عندي مشكلة وهي اني مش form هي اللي بتعرض data لل user مين اللي بيعرض هو packinglist component الفكرة اني دول اخوات فانت مش هينفع تستخدم نفس ال state مرتين
  // الحل انك تشوف اية component المشترك بينهم وتحطي فيها state ده وتبعت values بتاعت state ك prop وده احسن حل لانك ال data بتكون بتمشي من parent to child
  // ده كلو بيتسمي lift state up
  const [items, setItems] = useState([]); // هنا initial value بتكون array فاضي

  // const [numItems, setNumItems] = useState(0); // ده كده غلط لية لانك انت هتعمل كذا state علشان تحسب stats لل items اللي عندك فطريقة ده غلط خالص انت محتاج تعمل حاجة
  // اسمها derived state وده اني لوا state اللي عندي محتاج computed فانت اتعامل مع state واحده بس
  // const numItems = items.length; // انا هنا كده بحسب items اللي user بيكتبها

  // هنا بدل مانا اعمل ابعت 3props لل stats component لا انا ابعت prop واحد بس وهو items واعمل operations بتاعتي جواه component stats

  function handleAddItems(item) {
    setItems((items) => [...items, item]);
  }

  function handleDeleteItems(id) {
    // انا عندي مشكلة هنا وهي اني ال item اللي شايل button بتاع delete مش موجود في component بتاع parent اللي هو app فانت لازم تبعت function بتاعت setter ده ك
    // prop علشان ده يعمل update لل state اللي موجوده في parent
    setItems((items) => items.filter((item) => item.id !== id)); // انا استخدمت filter علشان انا عايز حاجة تغير في content state علشان تخلي react تعمل rerender لل component فانا عملت ده
  }

  function handleToggleItems(id) {
    // احنا عملنا هنا فكرة toggle وهي اني بيكون في checkbox بجانب كل element user بيدخلوا فبيعمل علامة صح لوا هو packed و هكذا الفكرة هنا بس انك هتعتمد علي انك
    // تبعت setterfunction اللي بتعمل update ك prop وبعت كده يقراءة ال component list وتبعت لية argument function اللي هو item.id لانك انت محتاج تعرف ال id بتاع ele
    setItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item,
      ),
    );
  }

  function handleDeleteAllItems() {
    if (window.confirm("are you sure delete all items")) {
      // عندك طريقتين اني امسح كل values من array وهي :
      // 1) used toSpliced method
      // 2) put the empty array in setter function
      setItems((items) => items.toSpliced(0));
      // setItems([]);
    }
  }

  return (
    <div className="app">
      <Logo />
      <Form onAddItems={handleAddItems} />
      <PackingList
        items={items}
        onDeleteItems={handleDeleteItems}
        onToggleItems={handleToggleItems}
        onDeleteAllItems={handleDeleteAllItems}
      />
      <Stats items={items} />
    </div>
  );
}
