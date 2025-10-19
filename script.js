document.addEventListener("DOMContentLoaded", function () {
  var mainContent = document.querySelector("#main-content-area");

  $ajaxUtils.sendGetRequest(
    "https://coursera-jhu-default-rtdb.firebaseio.com/categories.json",
    function (categories) {
      buildCategoriesView(categories);
    }
  );

  function buildCategoriesView(categories) {
    var html = '<div class="row">';
    for (var i = 0; i < categories.length; i++) {
      var name = categories[i].name;
      var short_name = categories[i].short_name;
      html +=
        '<div class="col-md-4 col-sm-6 category-tile" onclick="loadMenuItems(\'' +
        short_name +
        "')\">" +
        "<h3>" +
        name +
        "</h3></div>";
    }
    html += "</div>";
    mainContent.innerHTML = html;
  }

  window.loadMenuItems = function (categoryShort) {
    $ajaxUtils.sendGetRequest(
        "https://coursera-jhu-default-rtdb.firebaseio.com/categories.json",
        function (categories) {
            buildCategoriesView(categories);
        }
        );

  };

  function buildMenuItemsView(menuItems, categoryShort) {
    var html = "<h3>Category: " + categoryShort + "</h3>";
    for (var i = 0; i < menuItems.menu_items.length; i++) {
      var item = menuItems.menu_items[i];
      html +=
        '<div class="menu-item"><strong>' +
        item.name +
        "</strong>: " +
        item.description +
        "</div>";
    }
    mainContent.innerHTML = html;
  }
});
