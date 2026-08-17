/**
 * dsh-plugin-wallpaper browser bundle.
 *
 * Contributes two sidebar-footer buttons — a wallpaper picker (with local
 * image upload and a dim slider) and a one-click next-wallpaper switch —
 * plus the picker overlay in the shell overlay layer. Wallpapers apply
 * through the theme service's token-override layers, so everything is
 * restored automatically when the plugin is disabled or uninstalled.
 */
window.__ModuleLoader__.load({ id: "dsh-plugin-wallpaper", factory: (require) => {
	const React = require("react");

	const WALLPAPER_CSS = [
		".wpw-footer-row{display:flex;align-items:center;gap:2px}",
		".wpw-btn{position:relative;cursor:pointer;display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 8px;border:none;background:transparent;border-radius:999px;color:var(--dsw-alias-label-secondary);transition:background .15s ease,color .15s ease;font-family:inherit}",
		".wpw-btn:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}",
		".wpw-btn-active{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}",
		".wpw-btn-label{font-size:13px;line-height:1}",
		".wpw-btn-dot{position:absolute;top:3px;right:2px;width:6px;height:6px;border-radius:50%;background:var(--dsw-alias-brand-primary)}",
		".wpw-root{position:absolute;inset:0}",
		".wpw-scrim{position:absolute;inset:0;background:rgba(0,0,0,.08)}",
		".wpw-panel{position:absolute;left:12px;bottom:64px;width:328px;max-width:calc(100vw - 24px);box-sizing:border-box;background:var(--dsw-alias-bg-overlay);border:1px solid var(--dsw-alias-border-l2);border-radius:14px;padding:14px 14px 12px;box-shadow:0 16px 48px rgba(0,0,0,.28);animation:wpw-in .16s ease}",
		"@keyframes wpw-in{from{opacity:0;transform:translateY(6px) scale(.99)}to{opacity:1;transform:none}}",
		"@media (prefers-reduced-motion:reduce){.wpw-panel{animation:none}}",
		".wpw-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}",
		".wpw-title{font-size:13px;font-weight:600;color:var(--dsw-alias-label-primary)}",
		".wpw-close{cursor:pointer;border:none;background:transparent;color:var(--dsw-alias-label-secondary);font-size:12px;width:22px;height:22px;border-radius:6px;display:inline-flex;align-items:center;justify-content:center;padding:0}",
		".wpw-close:hover{background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary)}",
		".wpw-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px;max-height:min(46vh,420px);overflow-y:auto;padding-right:2px}",
		".wpw-card{cursor:pointer;border:1px solid var(--dsw-alias-border-l1);background:transparent;border-radius:10px;padding:6px;display:flex;flex-direction:column;gap:6px;transition:border-color .15s ease,transform .12s ease;box-sizing:border-box;text-align:left;font-family:inherit}",
		".wpw-card:hover{border-color:var(--dsw-alias-border-l2);transform:translateY(-1px)}",
		".wpw-card-active{border-color:var(--dsw-alias-brand-primary);box-shadow:0 0 0 1px var(--dsw-alias-brand-primary)}",
		".wpw-swatch{display:block;height:62px;border-radius:7px;border:1px solid var(--dsw-alias-border-l1)}",
		".wpw-swatch-img{background-size:cover;background-position:center;background-repeat:no-repeat}",
		".wpw-thumb-wrap{position:relative;display:block}",
		".wpw-thumb-wrap .wpw-swatch{display:block}",
		".wpw-del{position:absolute;top:4px;right:4px;width:20px;height:20px;border:none;border-radius:50%;cursor:pointer;background:rgba(0,0,0,.55);color:#fff;font-size:11px;line-height:1;display:inline-flex;align-items:center;justify-content:center;padding:0;opacity:0;transition:opacity .15s ease}",
		".wpw-card:hover .wpw-del,.wpw-del:focus-visible{opacity:1}",
		".wpw-del:hover{background:rgba(0,0,0,.8)}",
		".wpw-card-foot{display:flex;align-items:center;justify-content:space-between;padding:0 2px;gap:6px}",
		".wpw-name{font-size:12px;color:var(--dsw-alias-label-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}",
		".wpw-check{font-size:12px;color:var(--dsw-alias-brand-primary);flex:none}",
		".wpw-add{justify-content:center;align-items:center;border-style:dashed;min-height:96px;gap:4px;color:var(--dsw-alias-label-secondary)}",
		".wpw-add:hover{color:var(--dsw-alias-label-primary)}",
		".wpw-add:disabled{cursor:default;opacity:.6;transform:none}",
		".wpw-add-icon{font-size:18px;line-height:1;font-weight:500}",
		".wpw-add-text{font-size:12px}",
		".wpw-slider-row{display:flex;align-items:center;gap:10px;margin-top:12px}",
		".wpw-slider-label{font-size:12px;color:var(--dsw-alias-label-secondary);flex:none}",
		".wpw-slider{flex:1;min-width:0;accent-color:var(--dsw-alias-brand-primary);cursor:pointer;margin:0}",
		".wpw-slider-val{font-size:12px;color:var(--dsw-alias-label-primary);width:36px;text-align:right;font-variant-numeric:tabular-nums;flex:none}",
		".wpw-reset{cursor:pointer;margin-top:10px;width:100%;border:1px dashed var(--dsw-alias-border-l2);background:transparent;border-radius:8px;padding:7px 0;font-size:12px;color:var(--dsw-alias-label-secondary);transition:color .15s ease,border-color .15s ease;font-family:inherit}",
		".wpw-reset:hover{color:var(--dsw-alias-label-primary);border-color:var(--dsw-alias-brand-primary)}"
	].join("\n");

	const GRADIENTS = [
		{ id: "aurora", name: "极光", baseL: "radial-gradient(1100px 700px at 85% -10%, #9be7ff 0%, rgba(155,231,255,0) 62%), radial-gradient(1000px 700px at -10% 110%, #c9b6ff 0%, rgba(201,182,255,0) 58%), #eef3fb", baseD: "radial-gradient(1100px 700px at 85% -10%, #10495e 0%, rgba(16,73,94,0) 62%), radial-gradient(1000px 700px at -10% 110%, #33206b 0%, rgba(51,32,107,0) 58%), #0b0e19", sideL: "rgba(255,255,255,0.45)", sideD: "rgba(11,14,25,0.55)", layerL: "rgba(255,255,255,0.88)", layerD: "rgba(16,20,33,0.85)" },
		{ id: "sunset", name: "日暮", baseL: "radial-gradient(1000px 650px at 110% 8%, #ffc98f 0%, rgba(255,201,143,0) 60%), radial-gradient(1100px 750px at -10% 105%, #ffafc8 0%, rgba(255,175,200,0) 55%), #fbf2ea", baseD: "radial-gradient(1000px 650px at 110% 8%, #6b3020 0%, rgba(107,48,32,0) 60%), radial-gradient(1100px 750px at -10% 105%, #5c1c33 0%, rgba(92,28,51,0) 55%), #171114", sideL: "rgba(255,248,243,0.5)", sideD: "rgba(21,15,17,0.55)", layerL: "rgba(255,250,246,0.88)", layerD: "rgba(28,20,23,0.85)" },
		{ id: "ocean", name: "海雾", baseL: "radial-gradient(1000px 700px at 15% -10%, #8fdcff 0%, rgba(143,220,255,0) 60%), radial-gradient(900px 650px at 110% 110%, #7ff0d4 0%, rgba(127,240,212,0) 55%), #e9f6f8", baseD: "radial-gradient(1000px 700px at 15% -10%, #0d4257 0%, rgba(13,66,87,0) 60%), radial-gradient(900px 650px at 110% 110%, #0e5546 0%, rgba(14,85,70,0) 55%), #0a1118", sideL: "rgba(240,252,255,0.5)", sideD: "rgba(10,17,24,0.55)", layerL: "rgba(248,253,255,0.88)", layerD: "rgba(14,22,30,0.85)" },
		{ id: "forest", name: "森林", baseL: "radial-gradient(1000px 700px at -10% -10%, #a5e8b8 0%, rgba(165,232,184,0) 60%), radial-gradient(900px 650px at 110% 105%, #c3e88a 0%, rgba(195,232,138,0) 55%), #eef3e9", baseD: "radial-gradient(1000px 700px at -10% -10%, #16452a 0%, rgba(22,69,42,0) 60%), radial-gradient(900px 650px at 110% 105%, #3a5417 0%, rgba(58,84,23,0) 55%), #0d130e", sideL: "rgba(247,252,244,0.5)", sideD: "rgba(13,19,14,0.55)", layerL: "rgba(252,255,250,0.88)", layerD: "rgba(18,26,20,0.85)" },
		{ id: "sakura", name: "樱粉", baseL: "radial-gradient(950px 650px at 85% -5%, #ffc3dd 0%, rgba(255,195,221,0) 60%), radial-gradient(1000px 700px at 0% 110%, #dcc8ff 0%, rgba(220,200,255,0) 55%), #faf2f7", baseD: "radial-gradient(950px 650px at 85% -5%, #5b2340 0%, rgba(91,35,64,0) 60%), radial-gradient(1000px 700px at 0% 110%, #3b2a68 0%, rgba(59,42,104,0) 55%), #150f18", sideL: "rgba(255,247,251,0.5)", sideD: "rgba(19,14,22,0.55)", layerL: "rgba(255,250,253,0.88)", layerD: "rgba(24,18,27,0.85)" },
		{ id: "nebula", name: "星云", baseL: "radial-gradient(900px 600px at 15% 15%, #c0c9ff 0%, rgba(192,201,255,0) 58%), radial-gradient(1000px 700px at 90% 88%, #f4c6dd 0%, rgba(244,198,221,0) 58%), #f0f1f9", baseD: "radial-gradient(900px 600px at 15% 15%, #2c3790 0%, rgba(44,55,144,0) 58%), radial-gradient(1000px 700px at 90% 88%, #7e2f66 0%, rgba(126,47,102,0) 58%), #0d0f1e", sideL: "rgba(250,250,255,0.5)", sideD: "rgba(13,15,29,0.55)", layerL: "rgba(253,253,255,0.88)", layerD: "rgba(18,20,36,0.85)" },
		{ id: "ink", name: "玄墨", baseL: "radial-gradient(1200px 800px at 50% -20%, #dde3ec 0%, rgba(221,227,236,0) 65%), #f4f5f7", baseD: "radial-gradient(1200px 800px at 50% -20%, #232936 0%, rgba(35,41,54,0) 65%), #0b0c10", sideL: "rgba(248,249,251,0.55)", sideD: "rgba(12,13,17,0.6)", layerL: "rgba(255,255,255,0.9)", layerD: "rgba(19,21,27,0.88)" }
	];

	function createPlugin() {
		return {
			name: "dsh-wallpaper",
			inject: ["slots", "theme"],
			apply(ctx) {
				const state = { open: false, current: "default", dim: 60, images: [], loading: false };
				const listeners = new Set();
				let imgSeq = 0;
				let layerDisposer = null;
				let pendingInput = null;

				const emit = () => { for (const fn of listeners) fn(); };

				const currentEntry = () => {
					if (state.current.indexOf("img:") === 0) {
						const id = state.current.slice(4);
						for (const im of state.images) if (im.id === id) return im;
						return null;
					}
					for (const g of GRADIENTS) if (g.id === state.current) return g;
					return null;
				};

				const applyTokens = () => {
					const theme = ctx.get("theme");
					if (layerDisposer !== null) { layerDisposer(); layerDisposer = null; }
					const entry = currentEntry();
					if (entry === null || theme === undefined) { state.current = "default"; return; }
					const tokens = {};
					if (entry.dataUrl !== undefined) {
						const a = state.dim / 100;
						const imgVal = 'url("' + entry.dataUrl + '") center/cover no-repeat';
						let lightPre = "";
						let darkPre = "";
						if (a > 0) {
							lightPre = "linear-gradient(rgba(255,255,255," + a + "),rgba(255,255,255," + a + ")),";
							darkPre = "linear-gradient(rgba(0,0,0," + a + "),rgba(0,0,0," + a + ")),";
						}
						tokens["--dsw-alias-bg-base"] = { light: lightPre + imgVal, dark: darkPre + imgVal };
						tokens["--dsw-specific-sidebar-fill"] = { light: "rgba(255,255,255,0.5)", dark: "rgba(11,14,20,0.55)" };
						tokens["--dsw-alias-bg-layer-1"] = { light: "rgba(255,255,255,0.88)", dark: "rgba(16,20,30,0.85)" };
					} else {
						tokens["--dsw-alias-bg-base"] = { light: entry.baseL, dark: entry.baseD };
						tokens["--dsw-specific-sidebar-fill"] = { light: entry.sideL, dark: entry.sideD };
						tokens["--dsw-alias-bg-layer-1"] = { light: entry.layerL, dark: entry.layerD };
					}
					layerDisposer = theme.overrideTokens("dsh-wallpaper", tokens);
				};

				const switchNext = () => {
					const list = [];
					for (const g of GRADIENTS) list.push(g.id);
					for (const im of state.images) list.push("img:" + im.id);
					if (list.length === 0) return;
					const idx = list.indexOf(state.current);
					state.current = list[(idx + 1) % list.length];
					applyTokens();
					emit();
				};

				const removeImage = (id) => {
					state.images = state.images.filter((im) => im.id !== id);
					if (state.current === "img:" + id) { state.current = "default"; applyTokens(); }
					emit();
				};

				const readImage = (file) => new Promise((resolve, reject) => {
					const reader = new FileReader();
					reader.onerror = () => reject(new Error("read failed"));
					reader.onload = () => {
						const raw = String(reader.result);
						if (file.type === "image/gif" || file.size < 400 * 1024) { resolve(raw); return; }
						const img = new Image();
						img.onerror = () => resolve(raw);
						img.onload = () => {
							try {
								const MAX = 2560;
								let w = img.naturalWidth, h = img.naturalHeight;
								if (w > MAX || h > MAX) {
									const k = Math.min(MAX / w, MAX / h);
									w = Math.round(w * k); h = Math.round(h * k);
								}
								const canvas = document.createElement("canvas");
								canvas.width = w; canvas.height = h;
								const c2 = canvas.getContext("2d");
								if (c2 === null) { resolve(raw); return; }
								c2.drawImage(img, 0, 0, w, h);
								const keepAlpha = file.type === "image/png" || file.type === "image/webp";
								resolve(canvas.toDataURL(keepAlpha ? "image/png" : "image/jpeg", 0.85));
							} catch { resolve(raw); }
						};
						img.src = raw;
					};
					reader.readAsDataURL(file);
				});

				const pickFiles = () => {
					if (state.loading || document.body === null) return;
					if (pendingInput !== null) { pendingInput.remove(); pendingInput = null; }
					const input = document.createElement("input");
					input.type = "file";
					input.accept = "image/*";
					input.multiple = true;
					input.style.display = "none";
					let fired = false;
					input.addEventListener("change", () => {
						if (fired) return;
						fired = true;
						const files = input.files;
						input.remove();
						pendingInput = null;
						if (files === null || files.length === 0) return;
						state.loading = true;
						emit();
						const jobs = [];
						for (let i = 0; i < files.length; i++) {
							const file = files[i];
							jobs.push(readImage(file).then((dataUrl) => {
								imgSeq += 1;
								state.images.push({ id: String(imgSeq), name: file.name, dataUrl: dataUrl });
							}).catch(() => { console.error("dsh-wallpaper: failed to read " + file.name); }));
						}
						Promise.all(jobs).then(() => {
							state.loading = false;
							const last = state.images[state.images.length - 1];
							if (last !== undefined) { state.current = "img:" + last.id; applyTokens(); }
							emit();
						});
					});
					document.body.appendChild(input);
					pendingInput = input;
					input.click();
				};

				const useSnapshot = () => {
					const pair = React.useState(() => ({ open: state.open, current: state.current, dim: state.dim, images: state.images, loading: state.loading }));
					React.useEffect(() => {
						const fn = () => pair[1]({ open: state.open, current: state.current, dim: state.dim, images: state.images, loading: state.loading });
						listeners.add(fn);
						return () => { listeners.delete(fn); };
					}, []);
					return pair[0];
				};

				const picIcon = React.createElement("svg", { viewBox: "0 0 24 24", width: 15, height: 15, fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" },
					React.createElement("rect", { x: 3, y: 4.5, width: 18, height: 15, rx: 2.5 }),
					React.createElement("circle", { cx: 8.6, cy: 9.6, r: 1.7 }),
					React.createElement("path", { d: "M20.2 15.6l-4.6-4.8-8.4 8.5" })
				);
				const switchIcon = React.createElement("svg", { viewBox: "0 0 24 24", width: 15, height: 15, fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" },
					React.createElement("path", { d: "M3.5 8.5h13l-3.2-3.2" }),
					React.createElement("path", { d: "M20.5 15.5h-13l3.2 3.2" })
				);

				const WallpaperButtons = (props) => {
					const snap = useSnapshot();
					const wide = !!(props && props.wide);
					const mainChildren = [picIcon];
					if (wide) mainChildren.push(React.createElement("span", { className: "wpw-btn-label", key: "label" }, "壁纸"));
					if (snap.current !== "default") mainChildren.push(React.createElement("span", { className: "wpw-btn-dot", key: "dot" }));
					const switchChildren = [switchIcon];
					if (wide) switchChildren.push(React.createElement("span", { className: "wpw-btn-label", key: "label" }, "切换"));
					return React.createElement("div", { className: "wpw-footer-row" },
						React.createElement("button", {
							type: "button",
							className: "wpw-btn" + (snap.open ? " wpw-btn-active" : ""),
							title: "选择壁纸", "aria-label": "选择壁纸",
							onClick: () => { state.open = !state.open; emit(); }
						}, mainChildren),
						React.createElement("button", {
							type: "button",
							className: "wpw-btn",
							title: "切换到下一张壁纸", "aria-label": "切换到下一张壁纸",
							onClick: switchNext
						}, switchChildren)
					);
				};

				const WallpaperOverlay = () => {
					const snap = useSnapshot();
					if (!snap.open) return null;
					const cards = [];
					cards.push(React.createElement("button", {
						key: "add", type: "button", className: "wpw-card wpw-add",
						onClick: pickFiles, disabled: snap.loading
					},
						React.createElement("span", { className: "wpw-add-icon" }, snap.loading ? "…" : "+"),
						React.createElement("span", { className: "wpw-add-text" }, snap.loading ? "读取中" : "添加图片")
					));
					for (const g of GRADIENTS) {
						cards.push(React.createElement("div", {
							key: g.id, className: "wpw-card" + (snap.current === g.id ? " wpw-card-active" : ""),
							role: "button", tabIndex: 0, title: g.name,
							onClick: () => { state.current = g.id; applyTokens(); emit(); }
						},
							React.createElement("span", { className: "wpw-swatch", style: { background: g.baseD } }),
							React.createElement("span", { className: "wpw-card-foot" },
								React.createElement("span", { className: "wpw-name" }, g.name),
								snap.current === g.id ? React.createElement("span", { className: "wpw-check" }, "✓") : null
							)
						));
					}
					for (const im of snap.images) {
						const key = "img:" + im.id;
						cards.push(React.createElement("div", {
							key: key, className: "wpw-card wpw-card-img" + (snap.current === key ? " wpw-card-active" : ""),
							role: "button", tabIndex: 0, title: im.name,
							onClick: () => { state.current = key; applyTokens(); emit(); }
						},
							React.createElement("span", { className: "wpw-thumb-wrap" },
								React.createElement("span", { className: "wpw-swatch wpw-swatch-img", style: { backgroundImage: 'url("' + im.dataUrl + '")' } }),
								React.createElement("button", {
									type: "button", className: "wpw-del", title: "删除这张图片", "aria-label": "删除这张图片",
									onClick: (e) => { e.stopPropagation(); removeImage(im.id); }
								}, "✕")
							),
							React.createElement("span", { className: "wpw-card-foot" },
								React.createElement("span", { className: "wpw-name" }, im.name),
								snap.current === key ? React.createElement("span", { className: "wpw-check" }, "✓") : null
							)
						));
					}
					return React.createElement("div", { className: "wpw-root" },
						React.createElement("div", { className: "wpw-scrim", onClick: () => { state.open = false; emit(); } }),
						React.createElement("div", { className: "wpw-panel", role: "dialog", "aria-label": "壁纸设置" },
							React.createElement("div", { className: "wpw-head" },
								React.createElement("span", { className: "wpw-title" }, "壁纸"),
								React.createElement("button", { type: "button", className: "wpw-close", "aria-label": "关闭", onClick: () => { state.open = false; emit(); } }, "✕")
							),
							React.createElement("div", { className: "wpw-grid" }, cards),
							React.createElement("div", { className: "wpw-slider-row" },
								React.createElement("span", { className: "wpw-slider-label" }, "图片遮罩"),
								React.createElement("input", {
									type: "range", min: 0, max: 100, step: 5, className: "wpw-slider",
									value: snap.dim, "aria-label": "图片遮罩浓度",
									onChange: (e) => { state.dim = Number(e.target.value); applyTokens(); emit(); }
								}),
								React.createElement("span", { className: "wpw-slider-val" }, snap.dim + "%")
							),
							React.createElement("button", {
								type: "button", className: "wpw-reset",
								onClick: () => { state.current = "default"; applyTokens(); emit(); }
							}, "恢复默认")
						)
					);
				};

				ctx.effect(() => {
					const tag = document.createElement("style");
					tag.dataset.plugin = "dsh-plugin-wallpaper";
					tag.textContent = WALLPAPER_CSS;
					document.head.append(tag);
					return () => { tag.remove(); };
				}, "dsh-wallpaper: styles");

				const slots = ctx.get("slots");
				if (slots !== undefined) {
					slots.inject("sidebar.footer.action", () => slots.register(
						{ name: "sidebar.footer.action", id: "wallpaper", order: 20, label: "壁纸" },
						WallpaperButtons
					));
					slots.inject("shell.overlay", () => slots.register(
						{ name: "shell.overlay", id: "wallpaper", order: 20, label: "壁纸" },
						WallpaperOverlay
					));
				}

				ctx.effect(() => () => {
					if (pendingInput !== null) { pendingInput.remove(); pendingInput = null; }
					if (layerDisposer !== null) layerDisposer();
				}, "dsh-wallpaper: cleanup");
			}
		};
	}

	return createPlugin();
}});
