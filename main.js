

  class MenuItem {
      constructor(name, subItems = []) {
        this.name = name;
        this.subItems = subItems;
      }
    
      render() {
        const item = document.createElement("div");
        item.className = "menu-item";
        item.textContent = this.name;
    
        if (this.subItems.length > 0) {
          const submenu = document.createElement("div");
          submenu.className = "submenu";
    
          this.subItems.forEach(sub => submenu.appendChild(sub.render()));
    
          item.classList.add("has-submenu");
    
          item.addEventListener("click", () => {
            item.classList.toggle("open");
            submenu.classList.toggle("visible");
          });
    
          return [item, submenu];
        }
    
        return item;
      }
    }
    
    class Sidebar {
      constructor(rootId) {
        this.root = document.getElementById(rootId);
        this.menuItems = [];
      }
    
      addMenuItem(menuItem) {
        this.menuItems.push(menuItem);
      }
    
      render() {
        this.root.innerHTML = "";
    
        const header = document.createElement("div");
        header.className = "header";
        header.innerHTML = `<div class="logo">⚡</div><div class="menu-toggle">☰</div>`;
        this.root.appendChild(header);
    
        const menu = document.createElement("div");
        menu.className = "menu";
    
        this.menuItems.forEach(item => {
          const rendered = item.render();
          if (Array.isArray(rendered)) {
            menu.appendChild(rendered[0]);
            menu.appendChild(rendered[1]);
          } else {
            menu.appendChild(rendered);
          }
        });
    
        const bottom = document.createElement("div");
        bottom.className = "bottom-menu";
        bottom.innerHTML = `
          <div class="menu-item">Setting</div>
          <div class="menu-item">Help</div>
          <div class="footer">
            Terms &nbsp; Privacy &nbsp; Help <br>
            Copyright 2023 by UI-Lib
          </div>
        `;
    
        this.root.appendChild(menu);
        this.root.appendChild(bottom);
      }
    }
    
    class Header {
      constructor(rootId) {
        this.root = document.getElementById(rootId);
      }
    
      render() {
        const html = `
          <div class="main-header">
            <input class="search-input" type="text" placeholder="Search" />
            <div class="theme-icons">🌙 🔔</div>
            <button class="seller-btn">Become a seller</button>
            <div class="avatar">👤</div>
          </div>
        `;
        this.root.innerHTML = html;
      }
    }
    class CategoryTabs {
      constructor(rootId, categories) {
        this.root = document.getElementById(rootId);
        this.categories = categories;
      }
    
      render() {
        this.root.innerHTML = "";
        this.categories.forEach((cat, i) => {
          const tab = document.createElement("button");
          tab.className = "tab";
          tab.textContent = cat;
          if (i === 0) tab.classList.add("active"); 
    
          tab.addEventListener("click", () => {
            [...this.root.children].forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
          });
    
          this.root.appendChild(tab);
        });
      }
    }
    class Product {
      constructor(data) {
        this.data = data;
      }
    
      render() {
        const card = document.createElement("div");
        card.className = "product-card";
    
        card.innerHTML = `
          <img src="${this.data.image}" alt="${this.data.title}" />
          <div class="product-title">${this.data.title}</div>
          <div class="product-sub">${this.data.subtitle}</div>
          <div>
            <span class="product-price">$${this.data.price}</span>
            ${this.data.oldPrice ? `<span class="old-price">$${this.data.oldPrice}</span>` : ''}
          </div>
          <div class="product-info">
            <span>⭐ ${this.data.rating}</span>
            <span>${this.data.sold} sold</span>
          </div>
        `;
    
        return card;
      }
    }
    
    class ProductGrid {
      constructor(rootId) {
        this.root = document.getElementById(rootId);
        this.products = [];
      }
    
      addProduct(product) {
        this.products.push(product);
      }
    
      render() {
        this.root.innerHTML = "";
        this.products.forEach(p => {
          this.root.appendChild(p.render());
        });
      }
    }
    
    const sidebar = new Sidebar("sidebar");
    sidebar.addMenuItem(new MenuItem("Home"));
    sidebar.addMenuItem(new MenuItem("Discover", [
      new MenuItem("Electronics"),
      new MenuItem("Clothes"),
      new MenuItem("Bags"),
      new MenuItem("Food"),
    ]));
    sidebar.addMenuItem(new MenuItem("Popular Products"));
    sidebar.addMenuItem(new MenuItem("Top Authors"));
    sidebar.addMenuItem(new MenuItem("Feed"));
    sidebar.addMenuItem(new MenuItem("Contact"));
    sidebar.render();
    const header = new Header("header");
    header.render();

    const categoryTabs = new CategoryTabs("category-tabs", [
      "All", "Bags", "Audio", "Electronics", "Clothes", "Grocery", "Furniture", "Baby care", "Stationery", "Beauty & Makeup"
    ]);
    categoryTabs.render();

    const productGrid = new ProductGrid("product-grid");
    
    const productsData = [
      {
        image: "./Group 4253 (4).png",
        title: "MacBook Pro 13” Big Discount",
        subtitle: "Eshop Spot",
        price: "1999.00",
        oldPrice: "2499.00",
        sold: "18",
        rating: "5.0"
      },
      {
        image: "./Group 4253 (5).png",
        title: "Joystick Game Controller",
        subtitle: "Eshop Spot",
        price: "1099.00",
        oldPrice: "1599.00",
        sold: "18",
        rating: "5.0"
      },
      {
        image: "./Group 4253 (2).png",
        title: "Mavic Air Phantom 4 pro",
        subtitle: "Eshop Spot",
        price: "1999.00",
        oldPrice: "2999.00",
        sold: "11",
        rating: "5.0"
      },
      {
        image: "./Group 4253 (6).png",
        title: "Nikon D7500 20.9 Mp Touchscreen",
        subtitle: "Eshop Spot",
        price: "1999.00",
        oldPrice: "2499.00",
        sold: "12",
        rating: "5.0"
      },
      {
        image: "./shopping.avif",
        title: "Apple Airpods Pro White",
        subtitle: "Eshop Spot",
        price: "1999.00",
        oldPrice: "2499.00",
        sold: "16",
        rating: "5.0"
      },
      {
        image: "./shopping (1).avif",
        title: "Apple iMac Retina 5k 27\"",
        subtitle: "Eshop Spot",
        price: "1999.00",
        oldPrice: "2499.00",
        sold: "13",
        rating: "5.0"
      },
      {
        image: "./shopping (2).avif",
        title: "Apple iPhone X 256GB 3GB RAM",
        subtitle: "Eshop Spot",
        price: "1999.00",
        oldPrice: "2499.00",
        sold: "14",
        rating: "5.0"
      },
      {
        image: "./Group 4253 (10).png",
        title: "BEATS SOLO PRO I Wireless Headphone",
        subtitle: "Eshop Spot",
        price: "1999.00",
        oldPrice: "2499.00",
        sold: "19",
        rating: "5.0"
      },
      {
        image: "./Group 4253 (11).png",
        title: "Apple iPhone X 256GB 3GB RAM",
        subtitle: "Eshop Spot",
        price: "1999.00",
        oldPrice: "2499.00",
        sold: "13",
        rating: "5.0"
      },
      {
        image: "./Group 4253 (12).png",
        title: "BEATS SOLO PRO 1 Wireless Headphone",
        subtitle: "Eshop Spot",
        price: "1999.00",
        oldPrice: "2499.00",
        sold: "16",
        rating: "5.0"
      },
      {
        image: "./Group 4253 (13).png",
        title: "TP-Link Archer AX53 AX3000 Dual Band",
        subtitle: "Eshop Spot",
        price: "1999.00",
        oldPrice: "2499.00",
        sold: "14",
        rating: "5.0"
      },
      {
        image: "./Group 4253 (14).png",
        title: "Apple iPhone X 256GB 3GB RAM",
        subtitle: "Eshop Spot",
        price: "1999.00",
        oldPrice: "2499.00",
        sold: "10",
        rating: "5.0"
      },
      {
        image: "./Group 4253 (15).png",
        title: "BEATS SOLO PRO I Wireless Headphone",
        subtitle: "Eshop Spot",
        price: "1999.00",
        oldPrice: "2499.00",
        sold: "19",
        rating: "5.0"
      },
      {
        image: "./Group 4253 (16).png",
        title: "TP-Link Archer AX53 AX3000 Dual Band",
        subtitle: "Eshop Spot",
        price: "1999.00",
        oldPrice: "2499.00",
        sold: "15",
        rating: "5.0"
      },
      {
        image: "./Group 4253 (17).png",
        title: "Apple iPhone X 256GB 3GB RAM",
        subtitle: "Eshop Spot",
        price: "1999.00",
        oldPrice: "2499.00",
        sold: "16",
        rating: "5.0"
      },
      {
        image: "./Group 4253 (18).png",
        title: "BEATS SOLO PRO I Wireless Headphone",
        subtitle: "Eshop Spot",
        price: "1999.00",
        oldPrice: "2499.00",
        sold: "14",
        rating: "5.0"
      },
      {
        image: "./Group 4253 (19).png",
        title: "TP-Link Archer AX53 AX3000 Dual Band",
        subtitle: "Eshop Spot",
        price: "1999.00",
        oldPrice: "2499.00",
        sold: "12",
        rating: "5.0"
      },
      {
        image: "./Group 4253 (20).png",
        title: "Apple iPhone X 256GB 3GB RAM",
        subtitle: "Eshop Spot",
        price: "1999.00",
        oldPrice: "2499.00",
        sold: "17",
        rating: "5.0"
      },
      {
        image: "./Group 4253 (21).png",
        title: "BEATS SOLO PRO 1 Wireless Headphone",
        subtitle: "Eshop Spot",
        price: "1999.00",
        oldPrice: "2499.00",
        sold: "23",
        rating: "5.0"
      },
      {
        image: "./Group 4253 (22).png",
        title: "TP-Link Archer AX53 AX3000 Dual Band",
        subtitle: "Eshop Spot",
        price: "1999.00",
        oldPrice: "2499.00",
        sold: "20",
        rating: "5.0"
      },
      {
        image: "./Group 4253 (23).png",
        title: "Apple iPhone X 256GB 3GB RAM",
        subtitle: "Eshop Spot",
        price: "1999.00",
        oldPrice: "2499.00",
        sold: "19",
        rating: "5.0"
      },
      {
        image: "./Group 4253 (24).png",
        title: "BEATS SOLO PRO I Wireless Headphone",
        subtitle: "Eshop Spot",
        price: "1999.00",
        oldPrice: "2499.00",
        sold: "11",
        rating: "5.0"
      },
      {
        image: "./Group 4253 (25).png",
        title: "TP-Link Archer AX53 AX3000 Dual Band",
        subtitle: "Eshop Spot",
        price: "1999.00",
        oldPrice: "2499.00",
        sold: "13",
        rating: "5.0"   
      },
      {
        image: "./Group 4253 (26).png",
        title: "BEATS SOLO PRO I Wireless Headphone",
        subtitle: "Eshop Spot",
        price: "1999.00",
        oldPrice: "2499.00",
        sold: "17",
        rating: "5.0"
      },


      
    ];

    productsData.forEach(data => productGrid.addProduct(new Product(data)));
    
    productGrid.render();
    