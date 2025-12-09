export default defineAppConfig({
  pages: ["pages/home/index", "pages/history/index"],
  window: {
    backgroundTextStyle: "light",
    navigationBarBackgroundColor: "#fff",
    navigationBarTitleText: "TodoList",
    navigationBarTextStyle: "black",
  },
  tabBar: {
    color: "#666666",
    selectedColor: "#fa2c19",
    backgroundColor: "#ffffff",
    borderStyle: "black",
    list: [
      {
        pagePath: "pages/home/index",
        text: "今日",
        iconPath: "assets/home.png",
        selectedIconPath: "assets/home-active.png",
      },
      {
        pagePath: "pages/history/index",
        text: "历史",
        iconPath: "assets/history.png",
        selectedIconPath: "assets/history-active.png",
      },
    ],
  },
});
