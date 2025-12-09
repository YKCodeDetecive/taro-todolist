import React, { useState, useMemo } from "react";
import { View, ScrollView } from "@tarojs/components";
import {
  ConfigProvider,
  Cell,
  Checkbox,
  Button,
  Dialog,
} from "@nutui/nutui-react-taro";
import zhCN from "@nutui/nutui-react-taro/dist/locales/zh-CN";
import useTodosListStore from "../../store/todosList";
import "./index.scss";

function History() {
  const [deleteDialogVisible, setDeleteDialogVisible] = useState(false);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const { todos, toggleTodo, deleteTodo } = useTodosListStore();

  // 按日期分组 todos
  const groupedTodos = useMemo(() => {
    const groups: { [key: string]: typeof todos } = {};
    todos.forEach((todo) => {
      if (!groups[todo.date]) {
        groups[todo.date] = [];
      }
      groups[todo.date].push(todo);
    });

    // 按日期倒序排列
    return Object.keys(groups)
      .sort((a, b) => b.localeCompare(a))
      .map((date) => ({
        date,
        todos: groups[date].sort((a, b) => b.id - a.id), // 按 id 倒序（最新的在前）
      }));
  }, [todos]);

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

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    const isToday =
      dateStr ===
      `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
    const isYesterday =
      dateStr ===
      `${yesterday.getFullYear()}-${
        yesterday.getMonth() + 1
      }-${yesterday.getDate()}`;

    if (isToday) {
      return "今天";
    } else if (isYesterday) {
      return "昨天";
    } else {
      return `${date.getMonth() + 1}月${date.getDate()}日`;
    }
  };

  return (
    <ConfigProvider locale={zhCN}>
      <View className="history-page">
        <View className="header">
          <View className="title">历史记录</View>
        </View>

        <ScrollView className="history-content" scrollY>
          {groupedTodos.length === 0 ? (
            <View className="empty-state">
              <View className="empty-text">还没有任何待办事项~</View>
              <View className="empty-hint">去首页添加一些任务吧 ✨</View>
            </View>
          ) : (
            groupedTodos.map((group) => (
              <View key={group.date} className="date-group">
                <View className="date-header">
                  <View className="date-title">{formatDate(group.date)}</View>
                  <View className="date-count">{group.todos.length} 项</View>
                </View>
                <View className="todo-list">
                  {group.todos.map((todo) => (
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
                  ))}
                </View>
              </View>
            ))
          )}
        </ScrollView>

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

export default History;
