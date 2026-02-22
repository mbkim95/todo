import {AppShell} from "@/app/components/AppShell.tsx";
import {HeaderBar} from "@/app/components/HeaderBar.tsx";
import {QuickAddCard} from "@/app/components/QuickAddCard.tsx";
import {TaskList} from "@/app/components/TaskList.tsx";

function App() {
    return (
        <AppShell>
            <HeaderBar/>
            <QuickAddCard/>
            <TaskList/>
        </AppShell>
    )
}

export default App
