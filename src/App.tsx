import {AppShell} from "@/app/components/AppShell.tsx";
import {HeaderBar} from "@/app/components/HeaderBar.tsx";
import {QuickAddCard} from "@/app/components/QuickAddCard.tsx";
import {TaskList} from "@/app/components/TaskList.tsx";
import {dummyTodoList} from "@/Dummy.tsx";

function App() {
    return (
        <AppShell>
            <HeaderBar/>
            <QuickAddCard/>
            <TaskList list={dummyTodoList}/>
        </AppShell>
    )
}

export default App