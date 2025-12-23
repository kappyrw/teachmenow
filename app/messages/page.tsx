"use client"

import type React from "react"

import { useState } from "react"
import { SiteHeader } from "@/components/site-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Search, Send, Paperclip, MoreVertical } from "lucide-react"
import { mockUsers } from "@/lib/mock-data"

interface Message {
  id: string
  senderId: string
  content: string
  timestamp: Date
  read: boolean
}

interface Conversation {
  id: string
  participantId: string
  lastMessage: string
  lastMessageTime: Date
  unread: number
}

export default function MessagesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null)
  const [messageInput, setMessageInput] = useState("")

  // Mock data
  const currentUserId = "5" // Student
  const conversations: Conversation[] = [
    {
      id: "c1",
      participantId: "2",
      lastMessage: "Great question! Let me explain that concept again...",
      lastMessageTime: new Date("2025-01-05T14:30:00"),
      unread: 2,
    },
    {
      id: "c2",
      participantId: "3",
      lastMessage: "See you in tomorrow's class!",
      lastMessageTime: new Date("2025-01-04T10:15:00"),
      unread: 0,
    },
    {
      id: "c3",
      participantId: "4",
      lastMessage: "Thank you for your feedback!",
      lastMessageTime: new Date("2025-01-03T16:45:00"),
      unread: 1,
    },
  ]

  const messages: Record<string, Message[]> = {
    c1: [
      {
        id: "m1",
        senderId: "5",
        content: "Hi, I have a question about today's lesson on derivatives.",
        timestamp: new Date("2025-01-05T14:00:00"),
        read: true,
      },
      {
        id: "m2",
        senderId: "2",
        content: "Of course! I'd be happy to help. What would you like to know?",
        timestamp: new Date("2025-01-05T14:05:00"),
        read: true,
      },
      {
        id: "m3",
        senderId: "5",
        content: "I'm confused about the chain rule. Can you explain it again?",
        timestamp: new Date("2025-01-05T14:10:00"),
        read: true,
      },
      {
        id: "m4",
        senderId: "2",
        content:
          "Great question! Let me explain that concept again. The chain rule is used when you have a composite function...",
        timestamp: new Date("2025-01-05T14:30:00"),
        read: false,
      },
    ],
  }

  const filteredConversations = conversations.filter((conv) => {
    const participant = mockUsers.find((u) => u.id === conv.participantId)
    return (
      participant?.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      conv.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })

  const selectedMessages = selectedConversation ? messages[selectedConversation] || [] : []

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault()
    if (messageInput.trim()) {
      // In production, send message to API
      setMessageInput("")
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <SiteHeader />
      <div className="container max-w-7xl py-8 flex-1">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground mb-2">Messages</h1>
          <p className="text-muted-foreground">Communicate with your tutors and students</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 h-[calc(100vh-16rem)]">
          {/* Conversations List */}
          <Card className="lg:col-span-1">
            <CardContent className="p-0 h-full flex flex-col">
              <div className="p-4 border-b border-border">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search conversations..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="flex-1 overflow-y-auto">
                {filteredConversations.map((conversation) => {
                  const participant = mockUsers.find((u) => u.id === conversation.participantId)
                  if (!participant) return null

                  return (
                    <button
                      key={conversation.id}
                      onClick={() => setSelectedConversation(conversation.id)}
                      className={`w-full p-4 border-b border-border hover:bg-muted/50 transition-colors text-left ${
                        selectedConversation === conversation.id ? "bg-muted/50" : ""
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <Avatar className="h-12 w-12 flex-shrink-0">
                          <AvatarImage src={participant.avatar || "/placeholder.svg"} />
                          <AvatarFallback>{participant.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-semibold text-foreground truncate">{participant.name}</h4>
                            <span className="text-xs text-muted-foreground flex-shrink-0 ml-2">
                              {conversation.lastMessageTime.toLocaleTimeString("en-US", {
                                hour: "numeric",
                                minute: "2-digit",
                              })}
                            </span>
                          </div>
                          <div className="flex items-center justify-between">
                            <p className="text-sm text-muted-foreground truncate">{conversation.lastMessage}</p>
                            {conversation.unread > 0 && (
                              <Badge className="ml-2 flex-shrink-0 h-5 w-5 rounded-full p-0 flex items-center justify-center text-xs">
                                {conversation.unread}
                              </Badge>
                            )}
                          </div>
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            </CardContent>
          </Card>

          {/* Messages */}
          <Card className="lg:col-span-2">
            <CardContent className="p-0 h-full flex flex-col">
              {selectedConversation ? (
                <>
                  {/* Chat Header */}
                  <div className="p-4 border-b border-border flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage
                          src={
                            mockUsers.find(
                              (u) => u.id === conversations.find((c) => c.id === selectedConversation)?.participantId,
                            )?.avatar || "/placeholder.svg"
                          }
                        />
                        <AvatarFallback>
                          {mockUsers
                            .find(
                              (u) => u.id === conversations.find((c) => c.id === selectedConversation)?.participantId,
                            )
                            ?.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="font-semibold text-foreground">
                          {
                            mockUsers.find(
                              (u) => u.id === conversations.find((c) => c.id === selectedConversation)?.participantId,
                            )?.name
                          }
                        </h3>
                        <p className="text-xs text-muted-foreground">Online</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="icon">
                      <MoreVertical className="h-5 w-5" />
                    </Button>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {selectedMessages.map((message) => {
                      const isCurrentUser = message.senderId === currentUserId
                      const sender = mockUsers.find((u) => u.id === message.senderId)

                      return (
                        <div key={message.id} className={`flex gap-3 ${isCurrentUser ? "flex-row-reverse" : ""}`}>
                          <Avatar className="h-8 w-8 flex-shrink-0">
                            <AvatarImage src={sender?.avatar || "/placeholder.svg"} />
                            <AvatarFallback>{sender?.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div className={`flex flex-col ${isCurrentUser ? "items-end" : "items-start"} max-w-md`}>
                            <div
                              className={`rounded-lg px-4 py-2 ${
                                isCurrentUser ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
                              }`}
                            >
                              <p className="text-sm">{message.content}</p>
                            </div>
                            <span className="text-xs text-muted-foreground mt-1">
                              {message.timestamp.toLocaleTimeString("en-US", {
                                hour: "numeric",
                                minute: "2-digit",
                              })}
                            </span>
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  {/* Message Input */}
                  <div className="p-4 border-t border-border">
                    <form onSubmit={handleSendMessage} className="flex gap-2">
                      <Button type="button" variant="ghost" size="icon">
                        <Paperclip className="h-5 w-5" />
                      </Button>
                      <Input
                        placeholder="Type a message..."
                        value={messageInput}
                        onChange={(e) => setMessageInput(e.target.value)}
                        className="flex-1"
                      />
                      <Button type="submit" size="icon">
                        <Send className="h-5 w-5" />
                      </Button>
                    </form>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center">
                  <div className="text-center text-muted-foreground">
                    <p className="text-lg font-medium mb-2">No conversation selected</p>
                    <p className="text-sm">Choose a conversation from the list to start messaging</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
