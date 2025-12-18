import React, { useEffect, useState } from "react";
import axios from "axios";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { User, Mail, MessageSquare, Calendar } from "lucide-react";

const Messages = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        setLoading(true);
        const res = await axios.get("http://localhost:4000/api/message/messages");
        if (res.data.success) {
          setMessages(res.data.data);
        } else {
          setError("Failed to fetch messages.");
        }
      } catch (err) {
        console.error(err);
        setError("Server error while fetching messages.");
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, []);

  if (loading) {
    return <p className="text-center mt-20 text-gray-600">Loading messages...</p>;
  }

  if (error) {
    return <p className="text-center mt-20 text-red-500">{error}</p>;
  }

  return (
    <div className="min-h-screen bg-gray-50 px-6 py-16 flex flex-col items-center">
      <div className="max-w-5xl w-full text-center mb-10">
        <h1 className="text-4xl font-extrabold mb-3 text-gray-900 flex items-center justify-center gap-2">
          <MessageSquare className="h-8 w-8 text-green-500" />
          User Messages
        </h1>
        <p className="text-gray-600 text-lg">
          All messages submitted by users through the Contact Us form.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 w-full max-w-5xl">
        {messages.length === 0 && (
          <p className="text-center text-gray-500 col-span-2">No messages found.</p>
        )}

        {messages.map((msg) => (
          <Card
            key={msg._id}
            className="border border-gray-200 shadow-md hover:shadow-lg transition-all duration-300"
          >
            <CardHeader>
              <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                <User className="h-5 w-5 text-gray-500" /> {msg.name}
              </h3>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-gray-600 flex items-center gap-2">
                <Mail className="h-4 w-4 text-gray-400" /> {msg.email}
              </p>
              <p className="text-gray-700">{msg.message}</p>
              <p className="text-gray-400 text-xs flex items-center gap-1">
                <Calendar className="h-3 w-3" />{" "}
                {new Date(msg.createdAt).toLocaleString()}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Messages;
