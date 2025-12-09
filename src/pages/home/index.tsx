import React, { useState } from "react";
import { View } from "@tarojs/components";
import {
  Button,
  ConfigProvider,
  TextArea,
  Dialog,
  Cell,
  Checkbox,
} from "@nutui/nutui-react-taro";
import zhCN from "@nutui/nutui-react-taro/dist/locales/zh-CN";
import useTodosListStore from "../../store/todosList";
import "./index.scss";

function Home() {
  const [inputValue, setInputValue] = useState("");
  const [visible, setVisible] = useState(false);
  const [deleteDialogVisible, setDeleteDialogVisible] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const { addTodo, toggleTodo, deleteTodo, getTodayTodos } =
    useTodosListStore();
  const todayTodos = getTodayTodos();

  const handleAddTodo = () => {
    if (inputValue.trim()) {
      addTodo(inputValue.trim());
      setInputValue("");
      setVisible(false);
    }
  };

  const handleDelete = (id: number) => {
    setDeleteId(id);
    setDeleteDialogVisible(true);
  };

  const confirmDelete = () => {
    if (deleteId !== null) {
      deleteTodo(deleteId);
      setDeleteDialogVisible(false);
      setDeleteId(null);
    }
  };

  return (
    <ConfigProvider locale={zhCN}>
      <View className="home-page">
        <View className="header">
          <View className="title">今日待办</View>
          <Button type="primary" size="small" onClick={() => setVisible(true)}>
            添加任务
          </Button>
        </View>

        <View className="todo-list">
          {todayTodos.length === 0 ? (
            <View className="empty-state">
              <View className="empty-text">今天还没有待办事项哦~</View>
              <View className="empty-hint">点击右上角添加任务吧 ✨</View>
            </View>
          ) : (
            todayTodos.map((todo) => (
              <Cell key={todo.id} className="todo-item">
                <View className="todo-content">
                  <Checkbox
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                  >
                    <View
                      className={`todo-text ${
                        todo.completed ? "completed" : ""
                      }`}
                    >
                      {todo.text}
                    </View>
                  </Checkbox>
                </View>
                <Button
                  type="danger"
                  size="small"
                  onClick={() => handleDelete(todo.id)}
                  className="delete-btn"
                >
                  删除
                </Button>
              </Cell>
            ))
          )}
        </View>

        <Dialog
          visible={visible}
          title="添加待办"
          onConfirm={handleAddTodo}
          onCancel={() => {
            setVisible(false);
            setInputValue("");
          }}
        >
          <TextArea
            value={inputValue}
            onChange={(value) => setInputValue(value)}
            placeholder="请输入待办事项..."
            maxLength={100}
            showCount
            rows={3}
          />
        </Dialog>

        <Dialog
          visible={deleteDialogVisible}
          title="确认删除"
          content="确定要删除这条待办事项吗？"
          onConfirm={confirmDelete}
          onCancel={() => {
            setDeleteDialogVisible(false);
            setDeleteId(null);
          }}
        />
      </View>
    </ConfigProvider>
  );
}

export default Home;
