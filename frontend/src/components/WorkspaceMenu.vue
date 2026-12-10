<script setup lang="ts">
import {computed,onBeforeUnmount,ref,useId} from 'vue'
import StudentIcon from './StudentIcon.vue'

const props=defineProps<{items:{id:string;label:string;icon?:string;badge?:number}[];current:string;label:string;disabled?:boolean;logoutDisabled?:boolean;compact?:boolean;layout?:'balanced'}>()
const emit=defineEmits<{select:[id:string];logout:[]}>()
const dialog=ref<HTMLDialogElement>(),expanded=ref(false),menuId=useId()
const currentItem=computed(()=>props.items.find(item=>item.id===props.current))
const title=computed(()=>props.label.replace(/navigation$/i,'workspace'))
const icons:Record<string,string>={dashboard:'home',overview:'home',today:'home',setup:'semester',school:'course',rooms:'home',students:'profile',attendance:'schedule',homework:'course',register:'course',schedule:'schedule',timetable:'schedule',notices:'course',canteen:'canteen',menu:'canteen',details:'settings',account:'profile',transfer:'save',activity:'schedule',requests:'settings'}
function show(){if(props.disabled||!dialog.value)return;dialog.value.showModal();expanded.value=true}
function close(){dialog.value?.close();expanded.value=false}
function choose(id:string){if(props.disabled)return;close();if(id!==props.current)emit('select',id)}
function logout(){if(props.logoutDisabled)return;close();emit('logout')}
function backdrop(event:MouseEvent){if(event.target!==dialog.value)return;const box=dialog.value.getBoundingClientRect();if(event.clientX<box.left||event.clientX>box.right||event.clientY<box.top||event.clientY>box.bottom)close()}
onBeforeUnmount(close)
</script>

<template>
  <div class="workspace-menu-bar" :class="{'is-compact':compact}">
    <button type="button" class="workspace-menu-trigger" :aria-label="'Open '+label.toLowerCase()" aria-haspopup="dialog" :aria-expanded="expanded" :aria-controls="menuId" :disabled="disabled" @click="show"><StudentIcon name="menu"/><span>Menu</span></button>
    <span class="workspace-menu-current">{{currentItem?.label}}</span>
  </div>
  <Teleport to="body">
    <dialog ref="dialog" :id="menuId" class="workspace-drawer" :aria-labelledby="menuId+'-title'" @close="expanded=false" @click="backdrop">
      <div class="workspace-drawer-heading"><div><h2 :id="menuId+'-title'">{{title}}</h2><p>Choose a section</p></div><button type="button" class="workspace-drawer-close" aria-label="Close navigation" autofocus @click="close"><StudentIcon name="cancel"/></button></div>
      <nav :aria-label="label" class="workspace-drawer-links"><button v-for="item in items" :key="item.id" type="button" class="workspace-drawer-item" :aria-current="item.id===current?'page':undefined" :disabled="disabled" @click="choose(item.id)"><StudentIcon :name="item.icon||icons[item.id]||'course'"/><span>{{item.label}}</span><span v-if="item.badge" class="workspace-drawer-badge">{{item.badge}}</span></button></nav>
      <div class="workspace-drawer-account"><button type="button" class="workspace-drawer-item" :disabled="logoutDisabled" @click="logout"><StudentIcon name="logout"/><span>Log out</span></button></div>
    </dialog>
  </Teleport>
</template>

<style scoped>
/* Shared role drawer: component-owned geometry with the project palette. */
.workspace-menu-bar{display:flex;align-items:center;gap:16px;margin:var(--workspace-nav-margin,16px 0 20px);min-width:0}
.workspace-menu-bar>.workspace-menu-trigger{display:inline-flex;align-items:center;justify-content:center;gap:8px;width:auto;min-height:44px;margin:0;padding:10px 14px;border:1px solid var(--ui-rule);border-radius:var(--ui-radius);background:var(--ui-surface);color:var(--ui-accent);font-family:var(--ui-font);font-size:14px;line-height:1.4;font-weight:600}
.workspace-menu-trigger svg{width:20px;height:20px;flex-shrink:0}
.workspace-menu-current{color:var(--ui-ink);font-size:14px;font-weight:600;overflow-wrap:anywhere;min-width:0}
.workspace-menu-bar.is-compact{margin:0;flex-shrink:0}.is-compact .workspace-menu-current{display:none}
.workspace-drawer{position:fixed;inset:0 auto 0 0;margin:0;width:min(336px,calc(100% - 24px));height:100dvh;max-height:100dvh;max-width:none;padding:24px 16px;border:0;border-right:1px solid var(--ui-rule);border-radius:0;background:var(--ui-surface);color:var(--ui-ink);font-family:var(--ui-font);overflow-y:auto;overscroll-behavior:contain;box-sizing:border-box}
.workspace-drawer::backdrop{background:var(--ui-overlay)}
.workspace-drawer-heading{display:flex;align-items:start;justify-content:space-between;gap:12px;padding:0 8px 20px;border-bottom:1px solid var(--ui-rule)}
.workspace-drawer-heading h2{font-size:20px;font-weight:700;line-height:1.4;margin:0;overflow-wrap:anywhere}
.workspace-drawer-heading p{font-size:13px;line-height:1.5;color:var(--ui-muted);margin:8px 0 0}
.workspace-drawer .workspace-drawer-close{display:grid;place-items:center;flex-shrink:0;width:44px;height:44px;min-height:44px;margin:0;padding:12px;border:1px solid var(--ui-rule);border-radius:var(--ui-radius);background:var(--ui-surface);color:var(--ui-ink)}
.workspace-drawer-close svg{width:20px;height:20px}
.workspace-drawer-links{display:grid;gap:4px;padding:20px 0}
.workspace-drawer-account{border-top:1px solid var(--ui-rule);padding-top:12px}
.workspace-drawer .workspace-drawer-item{display:flex;align-items:center;gap:12px;width:100%;min-height:48px;margin:0;padding:12px;border:1px solid transparent;border-radius:var(--ui-radius);background:transparent;color:var(--ui-ink);font-family:var(--ui-font);font-size:14px;font-weight:500;line-height:1.5;text-align:left;white-space:normal;overflow-wrap:anywhere}
.workspace-drawer-item>svg{width:20px;height:20px;flex-shrink:0;color:var(--ui-muted);margin:0}
.workspace-drawer-item>span:first-of-type{flex:1;min-width:0}
.workspace-drawer .workspace-drawer-item[aria-current=page]{background:var(--ui-accent);color:var(--ui-surface)}
.workspace-drawer-item[aria-current=page]>svg{color:inherit}
.workspace-drawer .workspace-drawer-item:hover:not([aria-current=page]),.workspace-menu-trigger:hover,.workspace-drawer-close:hover{background:var(--ui-soft)}
.workspace-drawer-badge{min-width:24px;padding:0 6px;border:1px solid currentColor;border-radius:4px;font-size:12px;font-variant-numeric:tabular-nums;text-align:center}
.workspace-menu-trigger:focus-visible,.workspace-drawer button:focus-visible{outline:2px solid var(--ui-focus);outline-offset:2px}
.workspace-menu-trigger:disabled,.workspace-drawer-item:disabled{opacity:.55;cursor:not-allowed}
</style>
