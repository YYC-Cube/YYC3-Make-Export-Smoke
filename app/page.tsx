"use client"

// ============================================================
// make-export-smoke —— YYC3-Make 阶段④确定性填充产物
// 行业：knowledge ｜ 模板：T16-knowledge-wiki ｜ 引擎：deterministic
// 组件单一真值 = @yyc3/ui（@yyc3/ui）
// ============================================================
import * as UI from "@yyc3/ui"

const { Badge, Button, Card, CardContent, CardDescription, CardHeader, CardTitle, Skeleton, Separator, Tabs, TabsContent, TabsList, TabsTrigger } = UI

const stats: Array<[string, string, string]> = [
  "文档 1,832",
  "检索 60ms",
  "周活 412"
]

export default function HomePage() {
  return (
    <main className="min-h-screen space-y-8 bg-zinc-950 p-8 text-zinc-100">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold">知识库 Wiki</h1>
        <p className="text-sm opacity-60">文档 · 检索 · 权限分级</p>
        <Badge>make-export-smoke</Badge>
      </header>

      <section className="grid gap-4 sm:grid-cols-3">
        {stats.map(([k, v]) => (
          <Card key={k}>
            <CardHeader><CardTitle className="text-sm opacity-60">{k}</CardTitle></CardHeader>
            <CardContent className="text-2xl font-semibold">{v}</CardContent>
          </Card>
        ))}
      </section>

      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">总览</TabsTrigger>
          <TabsTrigger value="loading">骨架</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="pt-3 text-sm opacity-70">
          页面深度内容由阶段④ LLM 引擎按 SPEC 生成（M1-Stage3 接入点）。
        </TabsContent>
        <TabsContent value="loading" className="flex items-center gap-3 pt-3">
          <Skeleton className="h-10 w-10 rounded-full" /><Skeleton className="h-4 w-52" />
        </TabsContent>
      </Tabs>

      <Separator />
      <Button variant="outline">开始使用</Button>
    </main>
  )
}
