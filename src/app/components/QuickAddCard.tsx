import {Card, CardContent, CardHeader, CardTitle} from "@/components/ui/card.tsx";
import {Input} from "@/components/ui/input.tsx";
import {Button} from "@/components/ui/button.tsx";
import {Badge} from "@/components/ui/badge.tsx";
import {CalendarDays, Plus} from "lucide-react";

export function QuickAddCard() {
    return (
        <Card>
            <CardHeader className="pb-3">
                <CardTitle className="text-base">빠른 추가</CardTitle>
            </CardHeader>

            <CardContent className="space-y-3">

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_120px_150px_auto]">
                    <Input placeholder="할 일을 입력하세요"/>

                    {/*    Select 없이 뱃지로 자리만 잡아둠 */}
                    <Button variant="outline" className="justify-start">
                        <Badge variant="secondary">P1</Badge>
                        <span className="ml-2 text-sm text-muted-foreground">우선순위</span>
                    </Button>

                    <Button variant="outline" className="justify-start gap-2">
                        <CalendarDays className="h-4 w-4"/>
                        마감일 없음
                    </Button>

                    <Button className="gap-2">
                        <Plus className="h-4 w-4"/>
                        추가
                    </Button>
                </div>

                <p className="text-xs text-muted-foreground">
                    * 지금은 레이아웃만. (추가/엔터/저장은 나중)
                </p>
            </CardContent>
        </Card>
    );
}