import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

const App = () => {
  // --- Comment Section States ---
  const [comments, setComments] = useState([
    { id: 1, user: 'Ronel', text: 'Nice sa ana Gaw' },
    { id: 2, user: 'Jv', text: 'Wowooo' },
    { id: 3, user: 'Dyrow', text: 'Brrrbrrrbrr' },
  ]);
  const [newComment, setNewComment] = useState('');
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(55);
  const [showComments, setShowComments] = useState(false);

  // --- Chatbot States ---
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);

  // --- Comment Handlers ---
  const addComment = () => {
    if (newComment.trim()) {
      const comment = {
        id: comments.length + 1,
        user: 'John Paul',
        text: newComment.trim(),
      };
      setComments([comment, ...comments]);
      setNewComment('');
    }
  };

  const toggleLike = () => {
    setLiked(!liked);
    setLikeCount(prev => liked ? prev - 1 : prev + 1);
  };

  // --- Chatbot Handler ---
  const handleSendMessage = () => {
    if (!input.trim()) return;
    const message = { text: input, sender: 'user' };
    setMessages(prev => [...prev, message]);
    setInput('');

    let botResponse;
    if (input.toLowerCase().includes('hello')) {
      botResponse = 'Hi there! How are you?';
    } else if (input.toLowerCase().includes('kamusta')) {
      botResponse = 'Okay ramn Gara2 ka ?';
    } else {
      botResponse = 'Wako kasabot dong hahha?';
    }

    const botMessage = { text: botResponse, sender: 'bot' };
    setTimeout(() => {
      setMessages(prev => [...prev, message, botMessage]);
    }, 500);
  };

  return (
    <ScrollView style={styles.container}>
      {/* --- Post Section --- */}
      <Text style={styles.title}>Simple Post</Text>

      <View style={styles.actions}>
        <TouchableOpacity onPress={toggleLike} style={styles.actionBtn}>
          <Text>{liked ? '❤️' : '🤍'} {likeCount} Likes</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setShowComments(!showComments)} style={styles.actionBtn}>
          <Text>💬 {comments.length} Comments</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.inputRow}>
        <TextInput
          style={styles.input}
          placeholder="Write a comment..."
          value={newComment}
          onChangeText={setNewComment}
        />
        <Button title="Send" onPress={addComment} disabled={!newComment.trim()} />
      </View>

      {showComments && (
        <FlatList
          data={comments}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.comment}>
              <Text style={styles.commentUser}>{item.user}:</Text>
              <Text>{item.text}</Text>
            </View>
          )}
          ListEmptyComponent={<Text>No comments yet.</Text>}
        />
      )}

      {/* --- Chatbot Section --- */}
      <Text style={styles.title}>Chatbot 🤖</Text>
      <ScrollView style={styles.messages}>
        {messages.map((message, index) => (
          <Text
            key={index}
            style={message.sender === 'user' ? styles.userMessage : styles.botMessage}
          >
            {message.text}
          </Text>
        ))}
      </ScrollView>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.chatInput}
          value={input}
          onChangeText={setInput}
          placeholder="Type a message..."
        />
        <Button title="Send" onPress={handleSendMessage} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 15, marginTop: 10 },
  actions: { flexDirection: 'row', marginBottom: 10, justifyContent: 'space-between' },
  actionBtn: { padding: 10 },
  inputRow: { flexDirection: 'row', marginBottom: 10, alignItems: 'center' },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    marginRight: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 5,
  },
  comment: { flexDirection: 'row', marginBottom: 5 },
  commentUser: { fontWeight: 'bold', marginRight: 5 },

  // Chatbot Styles
  messages: { maxHeight: 300, marginBottom: 10 },
  userMessage: { color: 'blue', textAlign: 'right', marginBottom: 10 },
  botMessage: { color: 'green', textAlign: 'left', marginBottom: 10 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  chatInput: {
    flex: 1,
    height: 50,
    borderColor: 'gray',
    borderWidth: 1,
    padding: 10,
    marginRight: 10,
    borderRadius: 5,
  },
});

export default App;