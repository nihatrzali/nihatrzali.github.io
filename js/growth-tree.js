
(function () {
  const progressionMap = document.querySelector("[data-progression-map]");

  if (!progressionMap) return;

  const svgNamespace = "http://www.w3.org/2000/svg";
  const routesContainer = progressionMap.querySelector("[data-skill-routes]");
  const nodesContainer = progressionMap.querySelector("[data-skill-nodes]");
  const mobileContainer = progressionMap.querySelector("[data-mobile-skill-paths]");
  const modalBackdrop = document.querySelector("[data-achievement-modal]");

  if (!modalBackdrop) return;

  const modal = modalBackdrop.querySelector(".achievement-modal");
  const modalClose = modalBackdrop.querySelector("[data-modal-close]");
  const modalCategoryIcon = modalBackdrop.querySelector("[data-modal-category-icon]");
  const modalCategory = modalBackdrop.querySelector("[data-modal-category]");
  const modalTitle = modalBackdrop.querySelector("[data-modal-title]");
  const modalDescription = modalBackdrop.querySelector("[data-modal-description]");
  const modalContribution = modalBackdrop.querySelector("[data-modal-contribution]");
  const modalTechnologies = modalBackdrop.querySelector("[data-modal-technologies]");
  const modalStatus = modalBackdrop.querySelector("[data-modal-status]");
  const modalMedia = modalBackdrop.querySelector("[data-modal-media]");
  const modalMediaSection = modalBackdrop.querySelector("[data-modal-media-section]");
  const modalActions = modalBackdrop.querySelector("[data-modal-actions]");

  const playerLevel = progressionMap.querySelector("[data-player-level]");
  const totalXp = progressionMap.querySelector("[data-total-xp]");
  const xpProgress = progressionMap.querySelector("[data-xp-progress]");
  const xpFill = progressionMap.querySelector("[data-xp-fill]");
  const xpNextLevel = progressionMap.querySelector("[data-xp-next-level]");
  const completedCount = progressionMap.querySelector("[data-completed-count]");
  const totalCount = progressionMap.querySelector("[data-total-count]");

  const branches = [
    {
      name: "Projects",
      key: "projects",
      color: "#55edd4",
      icon: "projects",
      nodeShape: "hexagon",
      root: { x: 540, y: 340 },
      anchor: { x: 500, y: 295 },
      heading: { x: 86, y: 138, anchor: "start" },
      items: [
        {
          id: "logic-gates",
          title: "Logic Gates",
          description: "Building NOT, OR, and AND logic gates using electronic components to explore the fundamentals of digital electronics.",
          contribution: "Actively participated in constructing all three logic gates (NOT, OR, and AND) and testing their functionality.",
          technologies: ["Breadboard", "Transistors", "Resistors", "Push Buttons"],
          status: "Completed",
          destination: { label: "View Project", href: "logic-gates.html" },
          point: { x: 430, y: 250 }
        },
        {
          id: "hour-of-code",
          title: "Hour of AI",
          description: "Organizing an educational Hour of AI event to introduce schoolchildren to algorithms through fun and interactive activities.",
          contribution: "Contributed to organizing the event at Laçın Secondary School No. 11 and teaching children the fundamentals of algorithms through interactive activities.",
          technologies: ["Hour of Code", "Algorithmic Thinking", "Educational Activities"],
          status: "Completed",
          destination: { label: "View Project", href: "hour-of-code.html" },
          point: { x: 325, y: 195 }
        },
        {
          id: "robotics",
          title: "LEGO Mindstorms Robotics",
          description: "Developing a line-following robot using LEGO Mindstorms EV3 and programming it to navigate simple and complex paths.",
          contribution: "Contributed to writing the robot's code, explaining its logic, and participating in the roleplay presentation.",
          technologies: ["LEGO Mindstorms EV3", "EV3 Programming Environment", "Line-Following System", "Color and Gyro Sensors"],
          status: "Completed",
          destination: { label: "View Project", href: "robotics.html" },
          point: { x: 150, y: 300 }
        }
      ]
    },

    {
      name: "Public Speaking",
      key: "public-speaking",
      color: "#6dcdf5",
      icon: "public-speaking",
      nodeShape: "shield",
      root: { x: 540, y: 445 },
      anchor: { x: 500, y: 500 },
      heading: { x: 80, y: 465, anchor: "start" },
      items: [
        {
          id: "informative-speech",
          title: "Informative Speech",
          description: "As Team 5, we delivered an informative speech about entrepreneurship opportunities and how university students can turn their ideas into potential businesses.",
          contribution: "Presented one of the main body sections, explaining how students can test their business ideas and validate them through Minimum Viable Products (MVPs).",
          technologies: ["Microsoft PowerPoint"],
          status: "Completed",
          point: { x: 430, y: 535 }
        },
        {
          id: "individual-impromptu-speech",
          title: "Individual Impromptu Speech",
          description: "Delivered an individual spontaneous speech on a randomly assigned topic without prior preparation.",
          contribution: "Independently organized ideas and delivered the speech, demonstrating spontaneous thinking and public speaking skills.",
          technologies: ["Public Speaking", "Critical Thinking"],
          status: "Completed",
          point: { x: 340, y: 590 }
        },
        {
          id: "group-impromptu-speech",
          title: "Group Impromptu Speech",
          description: "Collaborated with a team to prepare and deliver a speech on a selected topic within a 35-minute preparation period.",
          contribution: "Delivered the final body section and created a smooth transition between the team's ideas and the conclusion.",
          technologies: ["Team Collaboration", "Public Speaking"],
          status: "Completed",
          point: { x: 250, y: 645 }
        },
        {
          id: "persuasive-speech",
          title: "Persuasive Speech",
          description: "An upcoming public speaking project focused on presenting and defending an argument.",
          technologies: ["Public Speaking", "Persuasive Communication"],
          status: "Locked",
          modalDisabled: true,
          point: { x: 160, y: 700 }
        }
      ]
    },

    {
      name: "Game Development",
      key: "game-development",
      color: "#5fd7ff",
      icon: "game-development",
      nodeShape: "diamond",
      root: { x: 660, y: 340 },
      anchor: { x: 710, y: 295 },
      heading: { x: 895, y: 145, anchor: "start" },
      items: [
        {
          id: "lovers-dimension",
          title: "Lovers' Dimension",
          description: "A game jam project developed in Unity. The project is being further improved through gameplay development, iteration, and mentor feedback.",
          contribution: "Contributed to the development of the game as part of the Gamepons Compass team, focusing on gameplay improvements and Unity implementation.",
          technologies: ["Unity", "C#", "Game Development"],
          status: "In Progress",
          media: {
            coverImage: null,
            screenshots: [],
            videoUrl: null,
            webglUrl: null,
            placeholders: [
              { label: "Game cover" },
              { label: "Gameplay screenshots" },
              { label: "Gameplay video" },
              { label: "Unity WebGL demo" }
            ]
          },
          destination: { label: "View Project Details", href: "lovers-dimension.html" },
          point: { x: 815, y: 250 }
        }
      ]
    },

    {
      name: "Leadership & Teamwork",
      key: "leadership",
      color: "#5bc9d5",
      icon: "leadership",
      nodeShape: "square",
      root: { x: 660, y: 395 },
      anchor: { x: 760, y: 395 },
      heading: { x: 964, y: 330, anchor: "start" },
      items: [
        {
          id: "student-success-community",
          title: "Student Success Community",
          description: "Participating in the Student Success Community as a Project Management Volunteer, contributing to student-led initiatives and event development.",
          contribution: "Proposed project ideas, participated in brainstorming and project development, and helped organize and arrange event spaces.",
          technologies: ["Project Management", "Team Collaboration", "Event Planning"],
          status: "In Progress",
          externalLinks: [],
          point: { x: 825, y: 365 }
        },
        {
          id: "gamepons-compass",
          title: "Gamepons Compass",
          description: "Collaborating with a team to further develop and improve Lovers' Dimension, our game jam project, with guidance and feedback from mentors.",
          contribution: "Contributed to game development, working on gameplay improvements and Unity implementation.",
          technologies: ["Unity", "C#", "Game Development"],
          status: "In Progress",
          externalLinks: [],
          point: { x: 920, y: 425 }
        }
      ]
    },

    {
      name: "AI & Technology",
      key: "ai-technology",
      color: "#92b8ff",
      icon: "ai-technology",
      nodeShape: "octagon",
      root: { x: 660, y: 445 },
      anchor: { x: 720, y: 500 },
      heading: { x: 902, y: 475, anchor: "start" },
      items: [
        {
          id: "ai-in-corporate-world",
          title: "AI in Corporate World Event",
          description: "Attended an event exploring the role of artificial intelligence in corporate environments, focusing on its integration into business operations and technical applications.",
          contribution: "Participated in the event and explored how AI is applied in real-world businesses, including problem-solving, product development, and data security challenges.",
          technologies: ["Artificial Intelligence", "Business Technology"],
          status: "Completed",
          destination: {
            label: "Open Journal Entry",
            href: "journal.html#ai-in-corporate-world"
          },
          point: { x: 780, y: 520 }
        },
        {
          id: "ai-product-development",
          title: "AI Product Development",
          description: "Exploring AI product development and its potential applications.",
          status: "Locked",
          modalDisabled: true,
          destination: { label: "Future Journal Entry", href: "journal.html#ai-product-development" },
          point: { x: 870, y: 585 }
        },
        {
          id: "ai-security",
          title: "AI Security",
          description: "Exploring data security and emerging challenges in artificial intelligence.",
          status: "Locked",
          modalDisabled: true,
          destination: { label: "Future Journal Entry", href: "journal.html#ai-security" },
          point: { x: 960, y: 650 }
        }
      ]
    }
  ];

  const branchOrder = [
    "projects",
    "game-development",
    "leadership",
    "public-speaking",
    "ai-technology"
  ];

  branches.sort(function (first, second) {
    return branchOrder.indexOf(first.key) - branchOrder.indexOf(second.key);
  });

  let closeTimer = null;
  let returnFocus = null;

  const categoryIconPaths = {
    projects: "M5 4h14v16H5z M8 8h8 M8 11h8 M8 14h5",
    "public-speaking": "M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0z M6 10a6 6 0 0 0 12 0 M12 16v4 M9 20h6",
    "game-development": "M7 8h10a4 4 0 0 1 3.8 5.2l-1 3a2 2 0 0 1-3.2.8L14 15H10l-2.6 2a2 2 0 0 1-3.2-.8l-1-3A4 4 0 0 1 7 8z M7 10v4 M5 12h4 M16 11h.1 M18 13h.1",
    leadership: "M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6z M2.5 19a5.5 5.5 0 0 1 11 0 M12 19a5.5 5.5 0 0 1 9.5 0",
    "ai-technology": "M8 8h8v8H8z M12 10.5v3 M10.5 12h3 M5 5v3 M19 5v3 M5 16v3 M19 16v3 M8 5H5v3 M16 5h3v3 M8 19H5v-3 M16 19h3v-3"
  };

  function createSvgElement(name, attributes) {
    const element = document.createElementNS(svgNamespace, name);
    Object.keys(attributes).forEach(function (key) {
      element.setAttribute(key, attributes[key]);
    });
    return element;
  }

  function createElement(name, className, text) {
    const element = document.createElement(name);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  }

  function statusClass(status) {
    return status.toLowerCase().replace(/\s+/g, "-");
  }

  function updateProgressionHud() {
    const achievements = branches.reduce(function (all, branch) {
      return all.concat(branch.items);
    }, []);

    const completed = achievements.filter(function (item) {
      return item.status === "Completed";
    }).length;

    const xp = completed * 100;
    const level = Math.floor(xp / 500) + 1;
    const xpInLevel = xp % 500;
    const progress = (xpInLevel / 500) * 100;

    playerLevel.textContent = String(level).padStart(2, "0");
    totalXp.textContent = String(xp);
    xpProgress.setAttribute("aria-valuenow", String(xpInLevel));
    xpFill.style.setProperty("--xp-progress", progress + "%");
    xpNextLevel.textContent = xpInLevel + " / 500 XP to Level " + (level + 1);
    completedCount.textContent = String(completed).padStart(2, "0");
    totalCount.textContent = String(achievements.length).padStart(2, "0");
  }

  function setPathColor(element, branch) {
    element.style.setProperty("--path-color", branch.color);
    return element;
  }

  function createCategoryIcon(branch, className) {
    const icon = createSvgElement("svg", {
      class: className,
      viewBox: "0 0 24 24",
      "aria-hidden": "true"
    });

    icon.appendChild(createSvgElement("path", {
      d: categoryIconPaths[branch.icon]
    }));

    return icon;
  }

  function createStatusMark(status, className) {
    const mark = createElement("span", className + " status-" + statusClass(status));
    const icon = createSvgElement("svg", {
      viewBox: "0 0 16 16",
      "aria-hidden": "true"
    });

    if (status === "Completed") {
      icon.appendChild(createSvgElement("path", {
        d: "m3 8 3.1 3.1L13 4.8"
      }));
    } else if (status === "In Progress") {
      icon.appendChild(createSvgElement("circle", {
        cx: "8",
        cy: "8",
        r: "5",
        class: "status-glyph-ring"
      }));
      icon.appendChild(createSvgElement("circle", {
        cx: "8",
        cy: "8",
        r: "1.5",
        class: "status-glyph-dot"
      }));
    } else {
      icon.appendChild(createSvgElement("path", {
        d: "M4.5 7V5a3.5 3.5 0 0 1 7 0v2"
      }));
      icon.appendChild(createSvgElement("rect", {
        x: "3.5",
        y: "7",
        width: "9",
        height: "7",
        rx: "1.5",
        class: "status-glyph-lock-body"
      }));
    }

    mark.appendChild(icon);
    return mark;
  }

  function hexagonPath(point, width, height) {
    return "M " + point.x + " " + (point.y - height / 2) +
      " L " + (point.x + width / 2) + " " + (point.y - height / 4) +
      " L " + (point.x + width / 2) + " " + (point.y + height / 4) +
      " L " + point.x + " " + (point.y + height / 2) +
      " L " + (point.x - width / 2) + " " + (point.y + height / 4) +
      " L " + (point.x - width / 2) + " " + (point.y - height / 4) + " Z";
  }

  function nodeShapePath(point, width, height, shape) {
    const left = point.x - width / 2;
    const right = point.x + width / 2;
    const top = point.y - height / 2;
    const bottom = point.y + height / 2;

    if (shape === "diamond") {
      return "M " + point.x + " " + top + " L " + right + " " + point.y +
        " L " + point.x + " " + bottom + " L " + left + " " + point.y + " Z";
    }

    if (shape === "square") {
      const radius = Math.min(width, height) * 0.18;
      return "M " + (left + radius) + " " + top + " H " + (right - radius) +
        " Q " + right + " " + top + " " + right + " " + (top + radius) +
        " V " + (bottom - radius) + " Q " + right + " " + bottom + " " + (right - radius) + " " + bottom +
        " H " + (left + radius) + " Q " + left + " " + bottom + " " + left + " " + (bottom - radius) +
        " V " + (top + radius) + " Q " + left + " " + top + " " + (left + radius) + " " + top + " Z";
    }

    if (shape === "shield") {
      return "M " + left + " " + top + " H " + right + " V " + (point.y + height * 0.15) +
        " Q " + point.x + " " + bottom + " " + left + " " + (point.y + height * 0.15) + " Z";
    }

    if (shape === "octagon") {
      const cut = Math.min(width, height) * 0.24;
      return "M " + (left + cut) + " " + top + " H " + (right - cut) +
        " L " + right + " " + (top + cut) + " V " + (bottom - cut) +
        " L " + (right - cut) + " " + bottom + " H " + (left + cut) +
        " L " + left + " " + (bottom - cut) + " V " + (top + cut) + " Z";
    }

    return hexagonPath(point, width, height);
  }

  function routePath(start, end) {
    const dx = end.x - start.x;
    const dy = end.y - start.y;
    const controlOneX = start.x + dx * 0.38;
    const controlOneY = start.y + dy * 0.08;
    const controlTwoX = end.x - dx * 0.38;
    const controlTwoY = end.y - dy * 0.08;

    return "M " + start.x + " " + start.y + " C " +
      controlOneX + " " + controlOneY + ", " +
      controlTwoX + " " + controlTwoY + ", " + end.x + " " + end.y;
  }

  function addBranchPath(parent, start, end, branch, status) {
    const data = routePath(start, end);

    parent.appendChild(setPathColor(createSvgElement("path", {
      d: data,
      class: "skill-route-bed"
    }), branch));

    parent.appendChild(setPathColor(createSvgElement("path", {
      d: data,
      class: "skill-route-active" +
        (status ? " status-" + statusClass(status) : " is-origin")
    }), branch));
  }

  function buildNode(branch, item) {
    const group = createSvgElement("g", {
      class: "skill-node shape-" + branch.nodeShape + " status-" + statusClass(item.status),
      "data-achievement-id": item.id,
      role: "button",
      tabindex: "0",
      "aria-label": item.title + ", " + item.status,
      "aria-pressed": "false"
    });

    if (item.modalDisabled) {
      group.setAttribute("aria-disabled", "true");
    }

    group.style.setProperty("--path-color", branch.color);

    group.appendChild(createSvgElement("path", {
      d: nodeShapePath(item.point, 58, 64, branch.nodeShape),
      class: "skill-node-aura"
    }));

    group.appendChild(createSvgElement("path", {
      d: nodeShapePath(item.point, 46, 52, branch.nodeShape),
      class: "skill-node-shell"
    }));

    group.appendChild(createSvgElement("path", {
      d: nodeShapePath(item.point, 34, 39, branch.nodeShape),
      class: "skill-node-core"
    }));

    const iconGroup = createSvgElement("g", {
      class: "skill-node-category-icon",
      transform: "translate(" + (item.point.x - 9) + " " + (item.point.y - 9) + ") scale(0.72)"
    });

    iconGroup.appendChild(createSvgElement("path", {
      d: categoryIconPaths[branch.icon]
    }));

    group.appendChild(iconGroup);

    const statusGroup = createSvgElement("g", {
      class: "skill-node-status",
      transform: "translate(" + (item.point.x + 12) + " " + (item.point.y + 11) + ") scale(0.72)"
    });

    statusGroup.appendChild(createSvgElement("circle", {
      cx: "8",
      cy: "8",
      r: "8",
      class: "skill-node-status-badge"
    }));

    if (item.status === "Completed") {
      statusGroup.appendChild(createSvgElement("path", {
        d: "m4.5 8 2.2 2.2 4.8-5",
        class: "skill-node-status-glyph"
      }));
    } else if (item.status === "In Progress") {
      statusGroup.appendChild(createSvgElement("circle", {
        cx: "8",
        cy: "8",
        r: "3.1",
        class: "skill-node-status-glyph"
      }));

      statusGroup.appendChild(createSvgElement("circle", {
        cx: "8",
        cy: "8",
        r: "1.2",
        class: "skill-node-status-dot"
      }));
    } else {
      statusGroup.appendChild(createSvgElement("path", {
        d: "M5 7V5.5a3 3 0 0 1 6 0V7",
        class: "skill-node-status-glyph"
      }));

      statusGroup.appendChild(createSvgElement("rect", {
        x: "4",
        y: "7",
        width: "8",
        height: "6",
        rx: "1",
        class: "skill-node-status-lock-body"
      }));
    }

    group.appendChild(statusGroup);

    const label = createSvgElement("text", {
      x: item.point.x + 30,
      y: item.point.y + 5,
      "text-anchor": "start",
      class: "skill-node-label"
    });

    label.textContent = item.title;
    group.appendChild(label);

    group.appendChild(createSvgElement("rect", {
      x: item.point.x - 34,
      y: item.point.y - 28,
      width: Math.max(68, item.title.length * 8 + 72),
      height: "56",
      class: "skill-node-hit-area",
      fill: "transparent",
      "pointer-events": "all",
      "aria-hidden": "true"
    }));

    group.addEventListener("click", function () {
      openAchievement(item, branch, group);
    });

    group.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openAchievement(item, branch, group);
      }
    });

    nodesContainer.appendChild(group);
  }

  function buildMobileBranch(branch) {
    const section = createElement("section", "mobile-skill-path");
    section.style.setProperty("--path-color", branch.color);

    const heading = createElement("h3", "mobile-skill-path-title", branch.name);
    heading.prepend(createCategoryIcon(branch, "mobile-path-icon"));

    const list = createElement("ul", "mobile-skill-nodes");

    section.appendChild(heading);

    branch.items.forEach(function (item) {
      const listItem = document.createElement("li");
      const button = createElement("button", "mobile-skill-node status-" + statusClass(item.status));

      button.type = "button";
      button.setAttribute("data-achievement-id", item.id);
      button.setAttribute("aria-label", item.title + ", " + item.status);
      button.setAttribute("aria-pressed", "false");

      if (item.modalDisabled) {
        button.setAttribute("aria-disabled", "true");
      }

      const orb = createElement("span", "mobile-node-emblem shape-" + branch.nodeShape);
      orb.appendChild(createCategoryIcon(branch, "mobile-node-icon"));

      button.appendChild(orb);
      button.appendChild(createElement("span", "mobile-node-title", item.title));
      button.appendChild(createStatusMark(item.status, "mobile-node-status"));
      button.appendChild(createElement("span", "mobile-node-status-label", item.status));

      button.addEventListener("click", function () {
        openAchievement(item, branch, button);
      });

      listItem.appendChild(button);
      list.appendChild(listItem);
    });

    section.appendChild(list);
    mobileContainer.appendChild(section);
  }

  function appendMediaPlaceholder(parent, label) {
    const item = createElement("div", "achievement-media-placeholder");

    const icon = createSvgElement("svg", {
      viewBox: "0 0 24 24",
      "aria-hidden": "true"
    });

    icon.appendChild(createSvgElement("path", {
      d: "M4 5h16v14H4z M4 15l4-4 4 4 3-3 5 5 M9 9h.01"
    }));

    item.appendChild(icon);
    item.appendChild(createElement("span", "achievement-media-label", label));
    item.appendChild(createElement("span", "achievement-media-placeholder-state", "Empty slot"));

    parent.appendChild(item);
  }

  function renderDetailValue(container, value) {
    container.replaceChildren();

    const items = Array.isArray(value) ? value.filter(Boolean) : [];

    if (typeof value === "string" && value.trim()) {
      container.appendChild(createElement("p", "achievement-detail-text", value));
      return;
    }

    if (items.length) {
      const list = createElement("ul", "achievement-technology-list");

      items.forEach(function (item) {
        list.appendChild(createElement("li", "achievement-technology", item));
      });

      container.appendChild(list);
      return;
    }

    container.appendChild(createElement("span", "achievement-detail-empty", "Not provided"));
  }

  function renderMedia(media) {
    modalMedia.replaceChildren();

    if (!media) return;

    let mediaCount = 0;

    if (media.coverImage) {
      const image = document.createElement("img");
      image.className = "achievement-media-cover";
      image.src = media.coverImage.src;
      image.alt = media.coverImage.alt;
      modalMedia.appendChild(image);
      mediaCount++;
    }

    (media.screenshots || []).forEach(function (screenshot) {
      const image = document.createElement("img");
      image.className = "achievement-media-screenshot";
      image.src = screenshot.src;
      image.alt = screenshot.alt;
      modalMedia.appendChild(image);
      mediaCount++;
    });

    if (media.videoUrl) {
      const video = document.createElement("video");
      video.className = "achievement-media-video";
      video.controls = true;
      video.src = media.videoUrl;
      modalMedia.appendChild(video);
      mediaCount++;
    }

    if (media.webglUrl) {
      const demoLink = createElement("a", "achievement-media-demo", "Open Unity WebGL demo");
      demoLink.href = media.webglUrl;
      demoLink.target = "_blank";
      demoLink.rel = "noopener";
      modalMedia.appendChild(demoLink);
      mediaCount++;
    }

    (media.placeholders || []).forEach(function (placeholder) {
      appendMediaPlaceholder(modalMedia, placeholder.label);
      mediaCount++;
    });

    if (!mediaCount) {
      appendMediaPlaceholder(modalMedia, "Related media");
    }
  }

  function renderActions(item) {
    modalActions.replaceChildren();

    const destinations = [];

    if (item.destination) {
      destinations.push(item.destination);
    }

    (item.externalLinks || []).forEach(function (link) {
      destinations.push(link);
    });

    destinations.forEach(function (destination) {
      const link = createElement("a", "button", destination.label);

      link.href = destination.href;

      if (destination.external) {
        link.target = "_blank";
        link.rel = "noopener";
      }

      modalActions.appendChild(link);
    });
  }

  function openAchievement(item, branch, trigger) {
    if (item.modalDisabled) return;

    window.clearTimeout(closeTimer);
    returnFocus = trigger;

    progressionMap.querySelectorAll("[data-achievement-id]").forEach(function (node) {
      const isSelected = node.getAttribute("data-achievement-id") === item.id;
      node.classList.toggle("is-selected", isSelected);
      node.setAttribute("aria-pressed", String(isSelected));
    });

    modalCategory.textContent = branch.name;
    modalCategoryIcon.replaceChildren();

    const categoryIcon = createCategoryIcon(branch, "achievement-modal-category-symbol");
    modalCategoryIcon.style.setProperty("--modal-path-color", branch.color);
    modalCategoryIcon.appendChild(categoryIcon);

    modalTitle.textContent = item.title;

    renderDetailValue(modalDescription, item.description);
    renderDetailValue(modalContribution, item.contribution);
    renderDetailValue(modalTechnologies, item.technologies);

    modalStatus.className = "achievement-status status-" + statusClass(item.status);
    modalStatus.textContent = item.status;
    modalStatus.prepend(createStatusMark(item.status, "achievement-status-icon"));

    const showRelatedMedia = Boolean(item.media);

    modalMediaSection.hidden = !showRelatedMedia;

    if (showRelatedMedia) {
      renderMedia(item.media);
    } else {
      modalMedia.replaceChildren();
    }

    renderActions(item);

    modalBackdrop.hidden = false;
    document.documentElement.classList.add("achievement-modal-open");
    document.body.classList.add("achievement-modal-open");

    modalClose.focus();

    window.getComputedStyle(modalBackdrop);
    modalBackdrop.classList.add("is-open");

    window.setTimeout(function () {
      modalClose.focus();
    }, 50);
  }

  function closeAchievement() {
    if (modalBackdrop.hidden || !modalBackdrop.classList.contains("is-open")) {
      return;
    }

    modalBackdrop.classList.remove("is-open");

    closeTimer = window.setTimeout(function () {
      modalBackdrop.hidden = true;

      document.documentElement.classList.remove("achievement-modal-open");
      document.body.classList.remove("achievement-modal-open");

      if (returnFocus && document.contains(returnFocus)) {
        returnFocus.focus();
      }
    }, 280);
  }

  modalClose.addEventListener("click", closeAchievement);

  modalBackdrop.addEventListener("click", function (event) {
    if (event.target === modalBackdrop) {
      closeAchievement();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (modalBackdrop.hidden) return;

    if (event.key === "Escape") {
      event.preventDefault();
      closeAchievement();
      return;
    }

    if (event.key === "Tab") {
      const focusable = Array.from(
        modal.querySelectorAll("button:not([disabled]), a[href], [tabindex]:not([tabindex='-1'])")
      ).filter(function (element) {
        return !element.hidden;
      });

      if (!focusable.length) {
        event.preventDefault();
        modal.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (!modal.contains(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  branches.forEach(function (branch) {
    addBranchPath(routesContainer, branch.root, branch.anchor, branch);

    let previousPoint = branch.anchor;

    branch.items.forEach(function (item) {
      addBranchPath(routesContainer, previousPoint, item.point, branch, item.status);
      previousPoint = item.point;
    });

    nodesContainer.appendChild(setPathColor(createSvgElement("path", {
      d: nodeShapePath(branch.anchor, 20, 22, branch.nodeShape),
      class: "skill-route-junction"
    }), branch));

    nodesContainer.appendChild(setPathColor(createSvgElement("circle", {
      cx: branch.root.x,
      cy: branch.root.y,
      r: "4",
      class: "skill-route-port"
    }), branch));

    const emblem = createSvgElement("path", {
      d: nodeShapePath(
        { x: branch.heading.x + 12, y: branch.heading.y - 5 },
        30,
        34,
        branch.nodeShape
      ),
      class: "skill-path-emblem"
    });

    setPathColor(emblem, branch);
    nodesContainer.appendChild(emblem);

    const icon = createSvgElement("g", {
      class: "skill-path-icon",
      transform: "translate(" + (branch.heading.x + 4) + " " + (branch.heading.y - 13) + ") scale(0.68)"
    });

    icon.style.setProperty("--path-color", branch.color);

    icon.appendChild(createSvgElement("path", {
      d: categoryIconPaths[branch.icon]
    }));

    nodesContainer.appendChild(icon);

    const heading = createSvgElement("text", {
      x: branch.heading.x + 26,
      y: branch.heading.y + 5,
      "text-anchor": branch.heading.anchor,
      class: "skill-path-label"
    });

    heading.style.setProperty("--path-color", branch.color);
    heading.textContent = branch.name;

    nodesContainer.appendChild(heading);

    branch.items.forEach(function (item) {
      buildNode(branch, item);
    });

    buildMobileBranch(branch);
  });

  updateProgressionHud();
})();
