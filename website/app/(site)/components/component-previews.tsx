"use client"

import * as React from "react"
import type { ColumnDef } from "@tanstack/react-table"
import { zhCN } from "date-fns/locale"
import { useForm } from "react-hook-form"
import { Bar, BarChart, XAxis } from "recharts"
import { toast } from "sonner"
import { ArrowRight, FileText, MoreHorizontal, Search } from "lucide-react"
import { componentCount, componentGroups, componentSourceUrl, type ComponentSlug } from "./catalog"
import { DataTable } from "@/components/joyally/data-table"
import { DatePicker } from "@/components/joyally/date-picker"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/joyally/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/joyally/ui/alert"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/joyally/ui/alert-dialog"
import { AspectRatio } from "@/components/joyally/ui/aspect-ratio"
import { Attachment, AttachmentContent, AttachmentDescription, AttachmentMedia, AttachmentTitle } from "@/components/joyally/ui/attachment"
import { Avatar, AvatarFallback } from "@/components/joyally/ui/avatar"
import { Badge } from "@/components/joyally/ui/badge"
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/joyally/ui/breadcrumb"
import { Bubble, BubbleContent, BubbleGroup } from "@/components/joyally/ui/bubble"
import { Button } from "@/components/joyally/ui/button"
import { ButtonGroup, ButtonGroupSeparator } from "@/components/joyally/ui/button-group"
import { Calendar } from "@/components/joyally/ui/calendar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/joyally/ui/card"
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/joyally/ui/carousel"
import { ChartContainer } from "@/components/joyally/ui/chart"
import { Checkbox } from "@/components/joyally/ui/checkbox"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/joyally/ui/collapsible"
import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem, ComboboxList } from "@/components/joyally/ui/combobox"
import { CodeBlock, CodeBlockActions, CodeBlockContent, CodeBlockCopyButton, CodeBlockHeader, CodeBlockTitle } from "@/components/joyally/ui/code-block"
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/joyally/ui/command"
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from "@/components/joyally/ui/context-menu"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/joyally/ui/dialog"
import { DirectionProvider } from "@/components/joyally/ui/direction"
import { Drawer, DrawerContent, DrawerDescription, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/joyally/ui/drawer"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/joyally/ui/dropdown-menu"
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyTitle } from "@/components/joyally/ui/empty"
import { Field, FieldDescription, FieldLabel } from "@/components/joyally/ui/field"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/joyally/ui/form"
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/joyally/ui/hover-card"
import { Input } from "@/components/joyally/ui/input"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/joyally/ui/input-group"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/joyally/ui/input-otp"
import { Item, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/joyally/ui/item"
import { Kbd, KbdGroup } from "@/components/joyally/ui/kbd"
import { Label } from "@/components/joyally/ui/label"
import { Marker, MarkerContent } from "@/components/joyally/ui/marker"
import { Menubar, MenubarContent, MenubarItem, MenubarMenu, MenubarTrigger } from "@/components/joyally/ui/menubar"
import { Message, MessageAvatar, MessageContent, MessageGroup, MessageHeader } from "@/components/joyally/ui/message"
import { MessageScroller, MessageScrollerContent, MessageScrollerItem, MessageScrollerProvider, MessageScrollerViewport } from "@/components/joyally/ui/message-scroller"
import { NativeSelect, NativeSelectOption } from "@/components/joyally/ui/native-select"
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "@/components/joyally/ui/navigation-menu"
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/joyally/ui/pagination"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/joyally/ui/popover"
import { Progress } from "@/components/joyally/ui/progress"
import { Questionnaire, QuestionnaireActions, QuestionnaireChoice, QuestionnaireChoices, QuestionnaireDescription, QuestionnaireError, QuestionnaireItem, QuestionnaireNext, QuestionnairePrevious, QuestionnaireProgress, QuestionnaireSubmit, QuestionnaireTitle } from "@/components/joyally/ui/questionnaire"
import { RadioGroup, RadioGroupItem } from "@/components/joyally/ui/radio-group"
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from "@/components/joyally/ui/resizable"
import { ScrollArea } from "@/components/joyally/ui/scroll-area"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/joyally/ui/select"
import { Separator } from "@/components/joyally/ui/separator"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/joyally/ui/sheet"
import { SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider } from "@/components/joyally/ui/sidebar"
import { Skeleton } from "@/components/joyally/ui/skeleton"
import { Slider } from "@/components/joyally/ui/slider"
import { Spinner } from "@/components/joyally/ui/spinner"
import { Switch } from "@/components/joyally/ui/switch"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/joyally/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/joyally/ui/tabs"
import { Textarea } from "@/components/joyally/ui/textarea"
import { Toggle } from "@/components/joyally/ui/toggle"
import { ToggleGroup, ToggleGroupItem } from "@/components/joyally/ui/toggle-group"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/joyally/ui/tooltip"
import { Trace, TraceCollapsible, TraceCollapsibleContent, TraceCollapsibleTrigger, TraceIcon, TraceLine, TraceTitle } from "@/components/joyally/ui/trace"
import { toast as shadcnToast } from "@/components/joyally/ui/toast"

const lakeItems = [
  ["cloud", "湖畔来信", "male"], ["scroll", "游记"], ["book", "藏书阁"], ["lens", "寻景", "female"],
  ["window", "借景窗"], ["tea", "茶室"], ["sprout", "新芽"], ["bamboo", "竹简"],
  ["tray", "沙盘"], ["scales", "衡量"], ["seal", "印记"], ["key", "钥匙"],
] as const

function SidebarPreview({ lake }: { lake: boolean }) {
  const [active, setActive] = React.useState("cloud")
  const offset = React.useRef(0)
  const restore = React.useCallback((menu: HTMLUListElement | null) => {
    if (menu) menu.scrollTop = offset.current
  }, [])
  if (!lake) return previews.sidebar
  return <SidebarProvider className="min-h-0 w-full">
    <link rel="stylesheet" href="/references/qingshan-lake/navigation/qingshan-navigation.css" precedence="lake-navigation" />
    <div className="jyd-lake-nav" data-lake="sidebar" data-layout="floating">
      <SidebarGroup>
        <SidebarGroupLabel>青山湖 · 水墨导航（12 项）</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu ref={restore} onScroll={event => { offset.current = event.currentTarget.scrollTop }}>
            {lakeItems.map(([icon, label, duck]) => (
              <SidebarMenuItem key={icon}>
                <SidebarMenuButton type="button" data-lake="nav-item" data-lake-swim={duck}
                  isActive={active === icon} aria-pressed={active === icon} onClick={() => setActive(icon)}>
                  <span data-lake-icon={icon} aria-hidden="true" /><span>{label}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </div>
  </SidebarProvider>
}

function FormPreview() {
  const form = useForm<{ name: string }>({ defaultValues: { name: "" } })
  return <Form {...form}><form onSubmit={form.handleSubmit(() => toast.success("示例已提交"))} className="grid w-full gap-3"><FormField control={form.control} name="name" rules={{ required: "请输入项目名称" }} render={({ field }) => <FormItem><FormLabel>项目名称</FormLabel><FormControl><Input placeholder="输入项目名称" {...field} /></FormControl><FormMessage /></FormItem>} /><Button type="submit" size="sm">提交</Button></form></Form>
}

const chartData = [{ month: "一月", amount: 8 }, { month: "二月", amount: 14 }, { month: "三月", amount: 11 }]
const tableRows = [{ name: "设计规范", status: "进行中" }, { name: "组件验收", status: "已完成" }, { name: "页面适配", status: "待处理" }]
const tableColumns: ColumnDef<(typeof tableRows)[number]>[] = [
  { accessorKey: "name", header: "任务名称" },
  { accessorKey: "status", header: "状态" },
]

function DatePickerPreview() {
  const [date, setDate] = React.useState<Date>()
  return <DatePicker value={date} onChange={setDate} />
}

function ButtonPreview() {
  const [feedback, setFeedback] = React.useState("选择按钮，查看操作反馈。")
  const [busy, setBusy] = React.useState(false)
  React.useEffect(() => {
    if (!busy) return
    const timer = window.setTimeout(() => {
      setBusy(false)
      setFeedback("示例已保存")
    }, 1200)
    return () => window.clearTimeout(timer)
  }, [busy])
  return <div className="grid gap-3">
    <div className="flex flex-wrap gap-2">
      <Button size="sm" className="min-w-[6.5em]" disabled={busy} aria-busy={busy} onClick={() => {
        setBusy(true)
        setFeedback("正在保存示例…")
      }}>{busy ? "保存中" : "保存示例"}</Button>
      <Button size="sm" variant="secondary" onClick={() => {
        setBusy(false)
        setFeedback("已取消")
      }}>取消</Button>
      <Button size="sm" variant="outline" onClick={() => setFeedback("预览内容：青山湖按钮示例")} disabled={busy}>预览</Button>
      <Button size="sm" variant="ghost" onClick={() => setFeedback("此处只演示按钮状态，不写入数据。")} disabled={busy}>说明</Button>
      <Button size="sm" variant="destructive" onClick={() => setFeedback("已清空示例")} disabled={busy}>清空</Button>
      <Button size="sm" disabled>不可操作</Button>
    </div>
    <span className="text-xs" role="status">{feedback}</span>
  </div>
}

const previews: Record<ComponentSlug, React.ReactNode> = {
  button: <ButtonPreview />,
  "button-group": <ButtonGroup><Button variant="outline" size="sm">上一步</Button><ButtonGroupSeparator /><Button variant="outline" size="sm">下一步</Button></ButtonGroup>,
  toggle: <Toggle aria-label="切换粗体" defaultPressed>加粗</Toggle>,
  "toggle-group": <ToggleGroup type="single" defaultValue="list" variant="outline"><ToggleGroupItem value="list">列表</ToggleGroupItem><ToggleGroupItem value="grid">网格</ToggleGroupItem></ToggleGroup>,
  "dropdown-menu": <DropdownMenu><DropdownMenuTrigger asChild><Button variant="outline" size="sm">更多操作 <MoreHorizontal /></Button></DropdownMenuTrigger><DropdownMenuContent><DropdownMenuItem>查看详情</DropdownMenuItem><DropdownMenuItem>复制链接</DropdownMenuItem></DropdownMenuContent></DropdownMenu>,
  "context-menu": <ContextMenu><ContextMenuTrigger className="jyd-preview-target">在这里点击右键</ContextMenuTrigger><ContextMenuContent><ContextMenuItem>复制</ContextMenuItem><ContextMenuItem>查看详情</ContextMenuItem></ContextMenuContent></ContextMenu>,
  menubar: <Menubar><MenubarMenu><MenubarTrigger>文件</MenubarTrigger><MenubarContent><MenubarItem>新建</MenubarItem><MenubarItem>保存</MenubarItem></MenubarContent></MenubarMenu><MenubarMenu><MenubarTrigger>编辑</MenubarTrigger><MenubarContent><MenubarItem>撤销</MenubarItem></MenubarContent></MenubarMenu></Menubar>,
  command: <Command className="w-full rounded-md border"><CommandInput placeholder="搜索命令" /><CommandList><CommandEmpty>没有结果</CommandEmpty><CommandGroup heading="常用"><CommandItem>打开项目</CommandItem><CommandItem>查看设置</CommandItem></CommandGroup></CommandList></Command>,
  kbd: <KbdGroup><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup>,
  input: <div className="grid w-full gap-2"><Input placeholder="输入项目名称" aria-label="项目名称" /><Input aria-label="错误状态" aria-invalid="true" defaultValue="名称过短" /><Input aria-label="不可编辑状态" disabled defaultValue="不可编辑" /></div>,
  "input-group": <InputGroup><InputGroupAddon><Search className="size-4" /></InputGroupAddon><InputGroupInput placeholder="搜索记录" aria-label="搜索记录" /></InputGroup>,
  textarea: <Textarea placeholder="写下项目说明" aria-label="项目说明" rows={3} />,
  select: <Select defaultValue="active"><SelectTrigger aria-label="选择状态"><SelectValue /></SelectTrigger><SelectContent><SelectItem value="active">进行中</SelectItem><SelectItem value="done">已完成</SelectItem></SelectContent></Select>,
  "native-select": <NativeSelect aria-label="选择优先级" defaultValue="normal"><NativeSelectOption value="normal">普通</NativeSelectOption><NativeSelectOption value="high">高优先级</NativeSelectOption></NativeSelect>,
  combobox: <Combobox items={["春", "夏", "秋"]}><ComboboxInput placeholder="选择季节" /><ComboboxContent><ComboboxList><ComboboxItem value="春">春</ComboboxItem><ComboboxItem value="夏">夏</ComboboxItem><ComboboxItem value="秋">秋</ComboboxItem></ComboboxList></ComboboxContent></Combobox>,
  checkbox: <label className="flex items-center gap-2 text-sm"><Checkbox defaultChecked />接收更新</label>,
  "radio-group": <RadioGroup defaultValue="standard" className="flex gap-4"><label className="flex items-center gap-2"><RadioGroupItem value="standard" />标准</label><label className="flex items-center gap-2"><RadioGroupItem value="compact" />紧凑</label></RadioGroup>,
  switch: <label className="flex items-center gap-3 text-sm"><Switch defaultChecked />开启通知</label>,
  slider: <Slider defaultValue={[40]} max={100} step={10} aria-label="信息密度" />,
  "input-otp": <InputOTP maxLength={4}><InputOTPGroup><InputOTPSlot index={0} /><InputOTPSlot index={1} /><InputOTPSlot index={2} /><InputOTPSlot index={3} /></InputOTPGroup></InputOTP>,
  field: <Field><FieldLabel htmlFor="preview-field">显示名称</FieldLabel><Input id="preview-field" placeholder="例如：设计系统" /><FieldDescription>用于列表和通知。</FieldDescription></Field>,
  form: <FormPreview />,
  label: <div className="grid gap-2"><Label htmlFor="preview-label">联系人</Label><Input id="preview-label" placeholder="输入联系人" /></div>,
  calendar: <Calendar mode="single" locale={zhCN} defaultMonth={new Date(2026, 10)} selected={new Date(2026, 10, 12)} className="rounded-md border" />,
  questionnaire: <Questionnaire items={[{ name: "focus", required: true, choices: [{ value: "layout" }, { value: "state" }] }]} onSubmit={event => { event.preventDefault(); toast.success("已记录选择") }}><QuestionnaireProgress /><QuestionnaireItem name="focus" required><QuestionnaireTitle>先优化哪一部分？</QuestionnaireTitle><QuestionnaireDescription>选择一个方向，再提交。</QuestionnaireDescription><QuestionnaireChoices><QuestionnaireChoice value="layout">页面构图</QuestionnaireChoice><QuestionnaireChoice value="state">组件状态</QuestionnaireChoice></QuestionnaireChoices><QuestionnaireError /></QuestionnaireItem><QuestionnaireActions><QuestionnairePrevious>上一步</QuestionnairePrevious><QuestionnaireNext>下一步</QuestionnaireNext><QuestionnaireSubmit>提交选择</QuestionnaireSubmit></QuestionnaireActions></Questionnaire>,
  table: <Table><TableHeader><TableRow><TableHead>任务</TableHead><TableHead>状态</TableHead></TableRow></TableHeader><TableBody><TableRow><TableCell>组件预览</TableCell><TableCell>进行中</TableCell></TableRow></TableBody></Table>,
  chart: <ChartContainer className="h-36 w-full" config={{ amount: { label: "任务", color: "var(--chart-1)" } }}><BarChart data={chartData}><XAxis dataKey="month" tickLine={false} axisLine={false} /><Bar dataKey="amount" fill="var(--color-amount)" radius={4} /></BarChart></ChartContainer>,
  progress: <div className="grid w-full gap-2 text-sm"><span>已完成 65%</span><Progress value={65} /></div>,
  badge: <div className="flex flex-wrap gap-2"><Badge>进行中</Badge><Badge variant="secondary">已完成</Badge><Badge variant="outline">待处理</Badge><Badge variant="destructive">需处理</Badge></div>,
  avatar: <Avatar><AvatarFallback>紫</AvatarFallback></Avatar>,
  skeleton: <div className="flex w-full items-center gap-3"><Skeleton className="size-9 rounded-full" /><Skeleton className="h-4 w-32" /></div>,
  spinner: <div className="flex items-center gap-2"><Spinner />正在加载</div>,
  pagination: <Pagination><PaginationContent><PaginationItem><PaginationPrevious href="#preview-pagination" /></PaginationItem><PaginationItem><PaginationLink href="#preview-pagination" isActive>1</PaginationLink></PaginationItem><PaginationItem><PaginationLink href="#preview-pagination">2</PaginationLink></PaginationItem><PaginationItem><PaginationNext href="#preview-pagination" /></PaginationItem></PaginationContent></Pagination>,
  empty: <Empty className="min-h-32 border"><EmptyHeader><EmptyTitle>暂无记录</EmptyTitle><EmptyDescription>创建第一条记录后会显示在这里。</EmptyDescription></EmptyHeader><EmptyContent><Button size="sm" onClick={() => toast.info("预览操作")}>新建记录</Button></EmptyContent></Empty>,
  item: <Item variant="outline" size="sm"><ItemMedia variant="icon"><FileText /></ItemMedia><ItemContent><ItemTitle>设计规范</ItemTitle><ItemDescription>刚刚更新</ItemDescription></ItemContent></Item>,
  trace: <Trace><TraceLine><TraceIcon><Search className="size-4" /></TraceIcon><TraceTitle>检索组件来源</TraceTitle></TraceLine><TraceCollapsible><TraceCollapsibleTrigger><TraceLine><TraceIcon><FileText className="size-4" /></TraceIcon><TraceTitle>核对主题状态</TraceTitle></TraceLine></TraceCollapsibleTrigger><TraceCollapsibleContent>检查浅色、深色和窄屏下的实际布局。</TraceCollapsibleContent></TraceCollapsible></Trace>,
  sidebar: <SidebarProvider className="min-h-0 w-full"><div className="w-full rounded-md border bg-sidebar p-2"><SidebarGroup><SidebarGroupLabel>工作区</SidebarGroupLabel><SidebarGroupContent><SidebarMenu><SidebarMenuItem><SidebarMenuButton isActive>项目总览</SidebarMenuButton></SidebarMenuItem><SidebarMenuItem><SidebarMenuButton>组件规范</SidebarMenuButton></SidebarMenuItem></SidebarMenu></SidebarGroupContent></SidebarGroup></div></SidebarProvider>,
  breadcrumb: <Breadcrumb><BreadcrumbList><BreadcrumbItem><BreadcrumbLink href="#preview-breadcrumb">工作台</BreadcrumbLink></BreadcrumbItem><BreadcrumbSeparator /><BreadcrumbItem><BreadcrumbPage>组件</BreadcrumbPage></BreadcrumbItem></BreadcrumbList></Breadcrumb>,
  tabs: <Tabs defaultValue="one" className="w-full"><TabsList><TabsTrigger value="one">概览</TabsTrigger><TabsTrigger value="two">详情</TabsTrigger></TabsList><TabsContent value="one" className="text-sm">概览内容</TabsContent><TabsContent value="two" className="text-sm">详情内容</TabsContent></Tabs>,
  "navigation-menu": <NavigationMenu viewport={false}><NavigationMenuList><NavigationMenuItem><NavigationMenuLink href="#preview-navigation-menu">总览</NavigationMenuLink></NavigationMenuItem><NavigationMenuItem><NavigationMenuLink href="#preview-navigation-menu">规范</NavigationMenuLink></NavigationMenuItem></NavigationMenuList></NavigationMenu>,
  collapsible: <Collapsible className="w-full"><CollapsibleTrigger asChild><Button variant="outline" size="sm">展开说明</Button></CollapsibleTrigger><CollapsibleContent className="pt-2 text-sm">这里是补充说明。</CollapsibleContent></Collapsible>,
  accordion: <Accordion type="single" collapsible className="w-full"><AccordionItem value="one"><AccordionTrigger>如何使用组件？</AccordionTrigger><AccordionContent>先选择基础组件，再映射语义 tokens。</AccordionContent></AccordionItem></Accordion>,
  "scroll-area": <ScrollArea className="h-24 w-full rounded-md border p-3"><div className="space-y-2 text-sm">{["第一条记录", "第二条记录", "第三条记录", "第四条记录", "第五条记录"].map(line => <p key={line}>{line}</p>)}</div></ScrollArea>,
  resizable: <ResizablePanelGroup orientation="horizontal" className="h-24 w-full rounded-md border"><ResizablePanel defaultSize={50} className="grid place-items-center text-sm">列表</ResizablePanel><ResizableHandle withHandle /><ResizablePanel defaultSize={50} className="grid place-items-center text-sm">详情</ResizablePanel></ResizablePanelGroup>,
  separator: <div className="grid w-full gap-3 text-sm"><span>第一部分</span><Separator /><span>第二部分</span></div>,
  direction: <DirectionProvider dir="rtl"><div dir="rtl" className="flex w-full items-center justify-between rounded-md border p-3 text-sm"><span>RTL layout</span><ArrowRight className="size-4" /></div></DirectionProvider>,
  dialog: <Dialog><DialogTrigger asChild><Button variant="outline" size="sm">打开弹窗</Button></DialogTrigger><DialogContent><DialogHeader><DialogTitle>编辑项目</DialogTitle><DialogDescription>这里展示弹窗内容和说明。</DialogDescription></DialogHeader></DialogContent></Dialog>,
  "alert-dialog": <AlertDialog><AlertDialogTrigger asChild><Button variant="outline" size="sm">确认操作</Button></AlertDialogTrigger><AlertDialogContent><AlertDialogHeader><AlertDialogTitle>确认继续？</AlertDialogTitle><AlertDialogDescription>此操作仅用于组件预览。</AlertDialogDescription></AlertDialogHeader><AlertDialogFooter><AlertDialogCancel>取消</AlertDialogCancel><AlertDialogAction>确认</AlertDialogAction></AlertDialogFooter></AlertDialogContent></AlertDialog>,
  drawer: <Drawer><DrawerTrigger asChild><Button variant="outline" size="sm">打开抽屉</Button></DrawerTrigger><DrawerContent><DrawerHeader><DrawerTitle>任务详情</DrawerTitle><DrawerDescription>从底部出现的内容区域。</DrawerDescription></DrawerHeader></DrawerContent></Drawer>,
  sheet: <Sheet><SheetTrigger asChild><Button variant="outline" size="sm">打开侧滑面板</Button></SheetTrigger><SheetContent><SheetHeader><SheetTitle>筛选条件</SheetTitle><SheetDescription>从页面右侧打开。</SheetDescription></SheetHeader></SheetContent></Sheet>,
  popover: <Popover><PopoverTrigger asChild><Button variant="outline" size="sm">选择日期</Button></PopoverTrigger><PopoverContent className="text-sm">在这里选择日期。</PopoverContent></Popover>,
  "hover-card": <HoverCard><HoverCardTrigger asChild><Button variant="link">查看维护者</Button></HoverCardTrigger><HoverCardContent className="text-sm">组件由 Joyally Design 维护。</HoverCardContent></HoverCard>,
  tooltip: <TooltipProvider><Tooltip><TooltipTrigger asChild><Button variant="outline" size="sm">悬停或聚焦</Button></TooltipTrigger><TooltipContent>补充提示</TooltipContent></Tooltip></TooltipProvider>,
  alert: <Alert><AlertTitle>保存成功</AlertTitle><AlertDescription>最新设置已应用。</AlertDescription></Alert>,
  toast: <Button variant="outline" size="sm" onClick={() => shadcnToast.add({ title: "设置已保存", description: "这是 shadcn/ui Base UI Toast 示例。", type: "success" })}>显示 Toast</Button>,
  sonner: <Button variant="outline" size="sm" onClick={() => toast.success("示例通知已显示")}>显示通知</Button>,
  card: <Card className="w-full"><CardHeader><CardTitle>项目概览</CardTitle><CardDescription>本周完成 8 项任务</CardDescription></CardHeader><CardContent>查看项目进度与下一步。</CardContent></Card>,
  "aspect-ratio": <AspectRatio ratio={16 / 9} className="grid w-full place-items-center rounded-md bg-secondary text-secondary-foreground">16 : 9</AspectRatio>,
  carousel: <Carousel className="w-4/5"><CarouselContent>{[1, 2, 3].map(n => <CarouselItem key={n}><div className="grid h-20 place-items-center rounded-md bg-secondary">第 {n} 页</div></CarouselItem>)}</CarouselContent><CarouselPrevious /><CarouselNext /></Carousel>,
  attachment: <Attachment><AttachmentMedia><FileText /></AttachmentMedia><AttachmentContent><AttachmentTitle>设计规范.pdf</AttachmentTitle><AttachmentDescription>1.2 MB · 已上传</AttachmentDescription></AttachmentContent></Attachment>,
  bubble: <BubbleGroup className="w-full"><Bubble variant="secondary"><BubbleContent>你好，今天想看什么？</BubbleContent></Bubble><Bubble align="end"><BubbleContent>查看组件。</BubbleContent></Bubble></BubbleGroup>,
  marker: <Marker variant="separator"><MarkerContent>今天</MarkerContent></Marker>,
  message: <MessageGroup className="w-full"><Message><MessageAvatar>紫</MessageAvatar><MessageContent><MessageHeader>设计助手</MessageHeader><Bubble variant="secondary"><BubbleContent>欢迎查看组件预览。</BubbleContent></Bubble></MessageContent></Message></MessageGroup>,
  "message-scroller": <MessageScrollerProvider><MessageScroller className="h-24 w-full rounded-md border"><MessageScrollerViewport><MessageScrollerContent className="gap-2 p-3">{["第一条消息", "第二条消息", "第三条消息", "第四条消息"].map(line => <MessageScrollerItem key={line} className="text-sm">{line}</MessageScrollerItem>)}</MessageScrollerContent></MessageScrollerViewport></MessageScroller></MessageScrollerProvider>,
  "code-block": <CodeBlock className="w-full"><CodeBlockHeader><CodeBlockTitle>theme.ts</CodeBlockTitle><CodeBlockActions><CodeBlockCopyButton value={'const theme = "joyally"'} /></CodeBlockActions></CodeBlockHeader><CodeBlockContent lineNumbers>{'const theme = "joyally"'}</CodeBlockContent></CodeBlock>,
}

export default function ComponentPreviews({ lake }: { lake: boolean }) {
  React.useEffect(() => {
    if (!window.location.hash.startsWith("#preview-")) return
    const targetId = window.location.hash.slice(1)
    const revealTarget = () => {
      if (window.location.hash === `#${targetId}`) {
        document.getElementById(targetId)?.scrollIntoView({ block: "start" })
      }
    }
    const frame = window.requestAnimationFrame(revealTarget)
    const settled = window.setTimeout(revealTarget, 900)
    return () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(settled)
    }
  }, [])
  return <section className="jyd-component-previews" aria-labelledby="jyd-previews-title">
    <div className="jyd-library-catalog-head"><div><span className="jyd-overline">LIVE PREVIEWS</span><h2 id="jyd-previews-title">逐个预览已接入组件</h2><p>这里展示 {componentCount} 个基础控件、两个组合与 Typeset 排版。控件可直接操作，并附源码入口。</p></div><Badge variant="outline">{componentCount + 3} 个预览</Badge></div>
    {componentGroups.map(group => <section className="jyd-preview-group" key={group.id} aria-labelledby={`preview-group-${group.id}`}><div className="jyd-preview-group-head"><div><span className="jyd-overline">{group.id.toUpperCase()}</span><h3 id={`preview-group-${group.id}`}>{group.title}</h3><p>{group.description}</p></div><span>{group.items.length} 个组件</span></div><div className="jyd-preview-grid">{group.items.map(([slug, label]) => <article className="jyd-preview-card" id={`preview-${slug}`} key={slug}><div className="jyd-preview-card-head"><h4>{label}</h4><code>{slug}</code></div><div className="jyd-preview-stage">{slug === "sidebar" ? <SidebarPreview lake={lake} /> : previews[slug]}</div><a href={lake && slug === "sidebar" ? "https://github.com/youngjunning/joyally-design/tree/main/assets/references/qingshan-lake/navigation" : componentSourceUrl(slug)} target="_blank" rel="noreferrer">查看源码 <span aria-hidden="true">↗</span></a></article>)}</div></section>)}
    <section className="jyd-preview-group" aria-labelledby="preview-group-composition"><div className="jyd-preview-group-head"><div><span className="jyd-overline">COMPOSITION</span><h3 id="preview-group-composition">组合与排版</h3><p>以基础组件组成完整操作，并用 Typeset 处理阅读内容。</p></div><span>3 个示例</span></div><div className="jyd-preview-grid"><article className="jyd-preview-card jyd-preview-card-wide" id="preview-data-table"><div className="jyd-preview-card-head"><h4>数据表格</h4><code>data-table</code></div><div className="jyd-preview-stage jyd-preview-stage-table"><DataTable columns={tableColumns} data={tableRows} searchColumn="name" searchPlaceholder="搜索任务名称" pageSize={2} /></div><a href="https://github.com/youngjunning/joyally-design/blob/main/website/components/joyally/data-table.tsx" target="_blank" rel="noreferrer">查看源码 <span aria-hidden="true">↗</span></a></article><article className="jyd-preview-card" id="preview-date-picker"><div className="jyd-preview-card-head"><h4>日期选择器</h4><code>date-picker</code></div><div className="jyd-preview-stage"><DatePickerPreview /></div><a href="https://github.com/youngjunning/joyally-design/blob/main/website/components/joyally/date-picker.tsx" target="_blank" rel="noreferrer">查看源码 <span aria-hidden="true">↗</span></a></article><article className="jyd-preview-card" id="preview-typeset"><div className="jyd-preview-card-head"><h4>Typeset 排版</h4><code>typeset.css</code></div><div className="jyd-preview-stage"><article className="typeset jyd-typeset-preview"><h3>阅读中的信息层级</h3><p>标题、正文与链接使用同一节奏。切换主题和明暗模式，观察文字的可读性。</p><ul><li>保留明确的段落间距</li><li><a href="https://ui.shadcn.com/docs/typeset" target="_blank" rel="noreferrer">查看官方 Typeset 指南</a></li></ul></article></div><a href="https://github.com/youngjunning/joyally-design/blob/main/website/app/%28site%29/components/typeset.css" target="_blank" rel="noreferrer">查看源码 <span aria-hidden="true">↗</span></a></article></div></section>
  </section>
}
