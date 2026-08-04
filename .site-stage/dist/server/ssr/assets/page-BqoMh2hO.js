import { a as require_react, o as __toESM, t as require_jsx_runtime } from "../index.js";
//#region app/page.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var projects = [
	{
		number: "01",
		title: "OpsFlow",
		type: "SaaS dashboard",
		description: "A focused operations workspace that turns scattered team data into clear, actionable workflows.",
		tags: [
			"Next.js",
			"TypeScript",
			"PostgreSQL"
		],
		accent: "coral"
	},
	{
		number: "02",
		title: "Cove Commerce",
		type: "E-commerce experience",
		description: "A conversion-minded storefront with fast product discovery, a frictionless cart, and thoughtful mobile UX.",
		tags: [
			"React",
			"Tailwind CSS",
			"Stripe"
		],
		accent: "sage"
	},
	{
		number: "03",
		title: "Pulse Analytics",
		type: "Data platform",
		description: "A calm analytics experience that makes complex performance data understandable at a glance.",
		tags: [
			"Next.js",
			"Recharts",
			"REST API"
		],
		accent: "blue"
	}
];
var skills = [
	["Frontend", "React, Next.js, TypeScript, Tailwind CSS"],
	["Backend", "Node.js, REST APIs, PostgreSQL, Prisma"],
	["Product", "UI/UX design, Design systems, Accessibility"],
	["Workflow", "Git, Testing, CI/CD, Agile collaboration"]
];
function Home() {
	const [dark, setDark] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const saved = localStorage.getItem("portfolio-theme");
		const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
		setDark(saved ? saved === "dark" : prefersDark);
	}, []);
	(0, import_react.useEffect)(() => {
		document.documentElement.dataset.theme = dark ? "dark" : "light";
	}, [dark]);
	const toggleTheme = () => {
		const next = !dark;
		setDark(next);
		localStorage.setItem("portfolio-theme", next ? "dark" : "light");
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
			className: "nav-wrap",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					className: "brand",
					href: "#top",
					"aria-label": "Back to top",
					children: ["LG", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "." })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					"aria-label": "Main navigation",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#work",
							children: "Work"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#about",
							children: "About"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#experience",
							children: "Experience"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "nav-actions",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						className: "theme-toggle",
						onClick: toggleTheme,
						"aria-label": `Switch to ${dark ? "light" : "dark"} mode`,
						title: `Switch to ${dark ? "light" : "dark"} mode`,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							children: dark ? "☀" : "☾"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						className: "contact-link",
						href: "#contact",
						children: ["Let's talk ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							children: "↗"
						})]
					})]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "hero shell",
			id: "top",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "availability",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}), " Available for select opportunities"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: [
					"I build digital products",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					"that feel ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "effortless." })
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hero-bottom",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Full-stack developer & product-minded designer crafting fast, accessible, and genuinely useful web experiences." }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						className: "circle-link",
						href: "#work",
						"aria-label": "View selected work",
						children: "↓"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hero-rule",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Based in the Philippines · Working worldwide" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Scroll to explore" })]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "work shell",
			id: "work",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "section-heading",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "eyebrow",
					children: "Selected work"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
					"Projects that deliver",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					"real ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "impact." })
				] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "A selection of products where strategy, design, and engineering came together to solve meaningful problems." })]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "project-grid",
				children: projects.map((project) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: `project-card ${project.accent}`,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "project-visual",
						"aria-hidden": "true",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "project-no",
							children: project.number
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mock-window",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mock-bar",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "mock-body",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {})
								]
							})]
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "project-content",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "project-type",
								children: project.type
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: project.title }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: project.description }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "project-footer",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: project.tags.map((tag) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: tag }, tag)) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "project-arrow",
									"aria-hidden": "true",
									children: "↗"
								})]
							})
						]
					})]
				}, project.title))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "about shell",
			id: "about",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "about-kicker",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "eyebrow",
						children: "A little about me"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "scribble",
						children: "Curious by default ✦"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "about-grid",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
						"I care about the ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "whole" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						"product—not just the code."
					] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "about-copy",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "I'm a full-stack developer who bridges engineering and design. I turn complex ideas into clear, polished products that people enjoy using." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "I work best where thoughtful UX, dependable technology, and measurable business outcomes overlap." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "#contact",
								children: ["More about my approach ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "→" })]
							})
						]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "stats",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "4+" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Years building",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"for the web"
						] })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "20+" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Projects shipped",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"end to end"
						] })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "100%" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Commitment to",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"quality craft"
						] })] })
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "expertise",
			id: "experience",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "shell",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "section-heading light",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "eyebrow",
						children: "Capabilities"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
						"What I bring",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						"to the ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "table." })
					] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "From first sketch to production release, I can own the details or collaborate seamlessly with your team." })]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "skill-list",
					children: skills.map(([title, detail], index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "skill-row",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: ["0", index + 1] }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: title }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: detail })
						]
					}, title))
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "contact shell",
			id: "contact",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "eyebrow",
					children: "Have a project in mind?"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
					"Let's make something",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "worth remembering." })
				] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					className: "email",
					href: "mailto:hello@lgomez.dev",
					children: ["hello@lgomez.dev ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "↗" })]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", {
			className: "shell",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					className: "brand",
					href: "#top",
					children: ["LG", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "." })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Designed & built with care · © 2026" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "#",
					children: "LinkedIn ↗"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "#",
					children: "GitHub ↗"
				})] })
			]
		})
	] });
}
//#endregion
export { Home as default };
