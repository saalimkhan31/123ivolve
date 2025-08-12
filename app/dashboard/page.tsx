import { DashboardLayout } from "@/components/dashboard-layout"
import { Button } from "@/components/ui/button"
import {
  Bot,
  MessageSquare,
  Users,
  TrendingUp,
  Plus,
  MoreVertical,
  Activity,
  Clock,
  Zap,
  ArrowRight,
  Eye,
  Settings,
} from "lucide-react"

export default function DashboardPage() {
  const stats = [
    {
      title: "Total Chatbots",
      value: "3",
      change: "+1 this month",
      icon: Bot,
      color: "text-emerald-600",
      bgColor: "bg-emerald-100",
    },
    {
      title: "Conversations",
      value: "1,247",
      change: "+12% from last month",
      icon: MessageSquare,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      title: "Active Users",
      value: "89",
      change: "+5% from last month",
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      title: "Response Rate",
      value: "98.5%",
      change: "+2.1% from last month",
      icon: TrendingUp,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
  ]

  const recentChatbots = [
    {
      name: "Customer Support Bot",
      status: "Active",
      conversations: 456,
      lastActive: "2 minutes ago",
      performance: 98,
    },
    {
      name: "Sales Assistant",
      status: "Active",
      conversations: 234,
      lastActive: "5 minutes ago",
      performance: 95,
    },
    {
      name: "FAQ Bot",
      status: "Training",
      conversations: 123,
      lastActive: "1 hour ago",
      performance: 87,
    },
  ]

  const recentActivity = [
    {
      action: "New conversation started",
      bot: "Customer Support Bot",
      time: "2 minutes ago",
      icon: MessageSquare,
    },
    {
      action: "Bot training completed",
      bot: "Sales Assistant",
      time: "1 hour ago",
      icon: Zap,
    },
    {
      action: "User feedback received",
      bot: "FAQ Bot",
      time: "3 hours ago",
      icon: Activity,
    },
    {
      action: "Performance report generated",
      bot: "Customer Support Bot",
      time: "5 hours ago",
      icon: TrendingUp,
    },
  ]

  return (
    <DashboardLayout>
      <div className="space-y-6 lg:space-y-8">
        {/* Header */}
        <div className="flex flex-col space-y-4 lg:flex-row lg:items-center lg:justify-between lg:space-y-0">
          <div>
            <h1 className="text-2xl lg:text-3xl xl:text-4xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600 mt-2 text-sm lg:text-base">
              Welcome back, John! Here&lsquo;s what&lsquo;s happening with your AI chatbots today.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="outline"
              className="glass-panel border-emerald-200/50 hover:bg-white/30 text-gray-700 bg-transparent"
            >
              <Eye className="w-4 h-4 mr-2" />
              View Reports
            </Button>
            <Button className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg hover:shadow-xl transition-all duration-300">
              <Plus className="w-4 h-4 mr-2" />
              Create New Bot
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="glass-panel rounded-xl p-6 shadow-sm border border-emerald-200/50 hover:shadow-lg hover-lift transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                  <p className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">{stat.value}</p>
                  <p className="text-sm text-green-600 font-medium">{stat.change}</p>
                </div>
                <div className={`p-4 rounded-xl ${stat.bgColor} shadow-sm`}>
                  <stat.icon className={`w-6 h-6 lg:w-7 lg:h-7 ${stat.color}`} />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 lg:gap-8">
          {/* Chatbots Overview */}
          <div className="xl:col-span-2 glass-panel rounded-xl shadow-sm border border-emerald-200/50">
            <div className="p-6 border-b border-gray-200/50">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">Your Chatbots</h2>
                  <p className="text-sm text-gray-500 mt-1">Manage and monitor your AI assistants</p>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50"
                >
                  View All
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {recentChatbots.map((bot, index) => (
                  <div
                    key={index}
                    className="flex flex-col lg:flex-row lg:items-center justify-between p-5 glass-panel border border-emerald-200/50 rounded-xl hover:bg-white/40 transition-all duration-300 hover-lift cursor-pointer"
                  >
                    <div className="flex items-center space-x-4 mb-3 lg:mb-0">
                      <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-green-400 rounded-xl flex items-center justify-center shadow-lg">
                        <Bot className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 text-base mb-1">{bot.name}</h3>
                        <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-medium ${
                              bot.status === "Active" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                            }`}
                          >
                            {bot.status}
                          </span>
                          <span>{bot.conversations} conversations</span>
                          <span className="flex items-center">
                            <Clock className="w-3 h-3 mr-1" />
                            {bot.lastActive}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between lg:justify-end space-x-4">
                      <div className="text-center lg:text-right">
                        <p className="text-lg font-bold text-gray-900">{bot.performance}%</p>
                        <p className="text-xs text-gray-500">Performance</p>
                      </div>
                      <Button variant="ghost" size="sm" className="p-2 hover:bg-gray-100 rounded-lg">
                        <MoreVertical className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="glass-panel rounded-xl shadow-sm border border-emerald-200/50">
            <div className="p-6 border-b border-gray-200/50">
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Recent Activity</h2>
                <p className="text-sm text-gray-500 mt-1">Latest updates from your bots</p>
              </div>
            </div>
            <div className="p-6">
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-3 p-3 rounded-xl hover:bg-white/30 transition-colors cursor-pointer"
                  >
                    <div className="w-10 h-10 bg-gradient-to-br from-gray-100 to-gray-200 rounded-xl flex items-center justify-center flex-shrink-0">
                      <activity.icon className="w-4 h-4 text-gray-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 mb-1">{activity.action}</p>
                      <p className="text-sm text-gray-500 truncate">{activity.bot}</p>
                      <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="glass-panel rounded-xl shadow-sm border border-emerald-200/50 p-6">
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-900">Quick Actions</h2>
            <p className="text-sm text-gray-500 mt-1">Common tasks and shortcuts</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <Button
              variant="outline"
              className="h-24 lg:h-28 flex-col space-y-3 glass-panel border-emerald-200/50 hover:bg-white/40 hover-lift bg-transparent text-sm font-medium shadow-sm hover:shadow-md transition-all duration-300"
            >
              <Plus className="w-7 h-7 text-emerald-600" />
              <span>Create Bot</span>
            </Button>
            <Button
              variant="outline"
              className="h-24 lg:h-28 flex-col space-y-3 glass-panel border-emerald-200/50 hover:bg-white/40 hover-lift bg-transparent text-sm font-medium shadow-sm hover:shadow-md transition-all duration-300"
            >
              <MessageSquare className="w-7 h-7 text-blue-600" />
              <span>View Chats</span>
            </Button>
            <Button
              variant="outline"
              className="h-24 lg:h-28 flex-col space-y-3 glass-panel border-emerald-200/50 hover:bg-white/40 hover-lift bg-transparent text-sm font-medium shadow-sm hover:shadow-md transition-all duration-300"
            >
              <TrendingUp className="w-7 h-7 text-purple-600" />
              <span>Analytics</span>
            </Button>
            <Button
              variant="outline"
              className="h-24 lg:h-28 flex-col space-y-3 glass-panel border-emerald-200/50 hover:bg-white/40 hover-lift bg-transparent text-sm font-medium shadow-sm hover:shadow-md transition-all duration-300"
            >
              <Settings className="w-7 h-7 text-gray-600" />
              <span>Settings</span>
            </Button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
