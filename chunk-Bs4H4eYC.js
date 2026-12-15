import{a as k,i as j,n as T,o as z,r as _,t as A}from"./chunk-ETnCoFuF.js";import{$t as df,Ar as xe,At as Zo,B as IC,Bt as ab,Cr as vd,Ct as Wn$1,D as Eb,Dr as wd,Dt as Xg,E as ET,F as Hb,Fr as zu,Gn as ni$1,Gt as b,In as ln$1,Ir as zy,It as _d,K as Jw,Kt as bC,L as Hp,Ln as ls,M as Gi$1,Mr as yb,Mt as Zx,N as Go,Nr as ye,Pn as lS,Q as MC,Qt as dS,Rn as m,S as Db,Sr as vb,Tr as wC,U as Jg,Un as nb,Ut as an$1,V as IT,Vn as mc,Vt as ae,Xn as pt,Y as L,Yn as pc,Yt as cn$1,Zn as q,_ as CT,_n as hC,_t as Up,c as Nt,cn as fc,cr as sb,ct as Qw,d as $a,dr as st$1,dt as Rb,et as O,f as $b,fn as gC,gr as ti$1,h as Bt,hn as gn$1,ht as Tt,i as f,in as em,it as QC,jn as kt,jr as xv,jt as Zr,kn as ke,kr as xC,l as ue,ln as fe,mt as TC,n as wt,nn as ec,nr as ri$1,o as u,on as fS,p as Ad,pr as tG,pt as Sb,qn as pD,r as D,rn as ei$1,s as G,sn as fb,st as Qr,t as Mt,tn as eG,tr as rb,ur as sn$1,ut as R,v as Ce,vn as hS,vr as tt,wn as ia,wr as w3,y as Cv,z as Hx,zn as mC}from"./main-EYCCS3NB.js";import{t as c}from"./chunk-I5mw8uYT.js";import{a as Oa,c as ba,d as ja,f as mn$1,g as ya,h as wn$1,i as Fa,l as fa,m as un$1,n as Ba,o as Ya,p as tr$1,r as Cn$1,s as ar$1,t as $a$1,u as ga}from"./chunk-DJ-ZP4n_.js";import{D as gn$2,E as et,I as un$2,L as wn$2,M as pn$1,N as po,T as dn$1,a as Gn$1,d as Ps,g as Ws,h as Ut$1,j as mn$2,k as ho,o as Gt$1,p as St,t as As,y as Ys}from"./chunk-xOQaVmX_.js";import{A as te,C as hn$1,E as kr,M as vt,O as nr$1,T as ji$1,_ as Tr,a as Ha,b as Xi$1,d as Oe,f as Ot,h as Rr,i as Ga,k as rr$1,l as Ji$1,m as Qn$1,n as Bn$1,o as Hi$1,p as Pr,r as Et,s as Ir,t as At,u as Ne,v as Ue,x as Yi$1,y as Vt}from"./chunk-UF0afeoK.js";var Wa=`/api/meses`;var qt=class a{http=m(zy);horizonte(){return this.http.get(`${Wa}/`)}visao(t){return this.http.get(`${Wa}/${t}/`)}static ɵfac=function(e){return new(e||a)};static ɵprov=O({token:a,factory:a.ɵfac,providedIn:`root`})};var bn=new b(`mat-slide-toggle-default-options`,{providedIn:`root`,factory:()=>({disableToggleValue:!1,hideIcon:!1,disabledInteractive:!1})});var $t=class{source;checked;constructor(t,e){this.source=t,this.checked=e}};var la=(()=>{class a{_elementRef=m(fe);_focusMonitor=m($a);_changeDetectorRef=m($b);defaults=m(bn);_injector=m(q);_signalFormField=null;_onChange=e=>{};_onTouched=()=>{};_validatorOnChange=()=>{};_uniqueId;_checked=!1;_createChangeEvent(e){return new $t(this,e)}_labelId;get buttonId(){return`${this.id||this._uniqueId}-button`}_switchElement;focus(){this._switchElement.nativeElement.focus()}_noopAnimations=Zr();_focused=!1;name=null;id;labelPosition=`after`;ariaLabel=null;ariaLabelledby=null;ariaDescribedby;required=!1;color;disabled=!1;fullWidth=!1;disableRipple=!1;tabIndex=0;get checked(){return this._checked}set checked(e){this._checked=e,this._changeDetectorRef.markForCheck()}hideIcon;disabledInteractive;change=new xe;toggleChange=new xe;get inputId(){return`${this.id||this._uniqueId}-input`}constructor(){m(Bt).load(Cv);let e=m(new Rb(`tabindex`),{optional:!0}),n=this.defaults;this.tabIndex=e==null?0:parseInt(e)||0,this.color=n.color||`accent`,this.id=this._uniqueId=m(df).getId(`mat-mdc-slide-toggle-`),this.hideIcon=n.hideIcon??!1,this.disabledInteractive=n.disabledInteractive??!1,this._labelId=this._uniqueId+`-label`}ngOnInit(){this._signalFormField=this._injector.get(Bn$1,void 0,{optional:!0,self:!0})}ngAfterContentInit(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(e=>{e===`keyboard`||e===`program`?(this._focused=!0,this._changeDetectorRef.markForCheck()):e||Promise.resolve().then(()=>{this._focused=!1,this._onTouched(),this._changeDetectorRef.markForCheck()})})}ngOnChanges(e){e.required&&this._validatorOnChange()}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef)}writeValue(e){this.checked=!!e}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}validate(e){return this.required&&e.value!==!0&&!this._signalFormField?{required:!0}:null}registerOnValidatorChange(e){this._validatorOnChange=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck()}toggle(){this.checked=!this.checked,this._onChange(this.checked)}_emitChangeEvent(){this._onChange(this.checked),this.change.emit(this._createChangeEvent(this.checked))}_handleClick(){this.disabled||(this.toggleChange.emit(),this.defaults.disableToggleValue||(this.checked=!this.checked,this._onChange(this.checked),this.change.emit(new $t(this,this.checked))))}_getAriaLabelledBy(){return this.ariaLabelledby?this.ariaLabelledby:this.ariaLabel?null:this._labelId}static ɵfac=function(n){return new(n||a)};static ɵcmp=(function(){let e=[`switch`],n=[`*`];function s(d,f){d&1&&(ia(0,`span`,11),em(),ia(1,`svg`,13),Jg(2,`path`,14),vd(),ia(3,`svg`,15),Jg(4,`path`,16),vd()())}return tt({type:a,selectors:[[`mat-slide-toggle`]],viewQuery:function(f,c){if(f&1&&ab(e,5),f&2){let T;TC(T=xC())&&(c._switchElement=T.first)}},hostAttrs:[1,`mat-mdc-slide-toggle`],hostVars:15,hostBindings:function(f,c){f&2&&(nb(`id`,c.id),ei$1(`tabindex`,null)(`aria-label`,null)(`name`,null)(`aria-labelledby`,null),_d(c.color?`mat-`+c.color:``),ln$1(`mat-mdc-slide-toggle-focused`,c._focused)(`mat-mdc-slide-toggle-checked`,c.checked)(`mat-slide-toggle-full-width`,c.fullWidth)(`_mat-animation-noopable`,c._noopAnimations))},inputs:{name:`name`,id:`id`,labelPosition:`labelPosition`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],required:[2,`required`,`required`,pt],color:`color`,disabled:[2,`disabled`,`disabled`,pt],fullWidth:[2,`fullWidth`,`fullWidth`,pt],disableRipple:[2,`disableRipple`,`disableRipple`,pt],tabIndex:[2,`tabIndex`,`tabIndex`,d=>d==null?0:Ad(d)],checked:[2,`checked`,`checked`,pt],hideIcon:[2,`hideIcon`,`hideIcon`,pt],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,pt]},outputs:{change:`change`,toggleChange:`toggleChange`},exportAs:[`matSlideToggle`],features:[Sb([{provide:Ue,useExisting:ls(()=>a),multi:!0},{provide:te,useExisting:a,multi:!0}]),Go],ngContentSelectors:n,decls:14,vars:27,consts:[[`switch`,``],[`mat-internal-form-field`,``,3,`labelPosition`],[`role`,`switch`,`type`,`button`,1,`mdc-switch`,3,`click`,`tabIndex`,`disabled`],[1,`mat-mdc-slide-toggle-touch-target`],[1,`mdc-switch__track`],[1,`mdc-switch__handle-track`],[1,`mdc-switch__handle`],[1,`mdc-switch__shadow`],[1,`mdc-elevation-overlay`],[1,`mdc-switch__ripple`],[`mat-ripple`,``,1,`mat-mdc-slide-toggle-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`,`matRippleCentered`],[1,`mdc-switch__icons`],[1,`mdc-label`,3,`click`,`for`],[`viewBox`,`0 0 24 24`,`aria-hidden`,`true`,1,`mdc-switch__icon`,`mdc-switch__icon--on`],[`d`,`M19.69,5.23L8.96,15.96l-4.23-4.23L2.96,13.5l6,6L21.46,7L19.69,5.23z`],[`viewBox`,`0 0 24 24`,`aria-hidden`,`true`,1,`mdc-switch__icon`,`mdc-switch__icon--off`],[`d`,`M20 13H4v-2h16v2z`]],template:function(f,c){if(f&1&&(ri$1(),ia(0,`div`,1)(1,`button`,2,0),rb(`click`,function(){return c._handleClick()}),Jg(3,`div`,3)(4,`span`,4),ia(5,`span`,5)(6,`span`,6)(7,`span`,7),Jg(8,`span`,8),vd(),ia(9,`span`,9),Jg(10,`span`,10),vd(),ti$1(11,s,5,0,`span`,11),vd()()(),ia(12,`label`,12),rb(`click`,function(Te){return Te.stopPropagation()}),kt(13),vd()()),f&2){let T=MC(2);Xg(`labelPosition`,c.labelPosition),Zo(),ln$1(`mdc-switch--selected`,c.checked)(`mdc-switch--unselected`,!c.checked)(`mdc-switch--checked`,c.checked)(`mdc-switch--disabled`,c.disabled)(`mat-mdc-slide-toggle-disabled-interactive`,c.disabledInteractive),Xg(`tabIndex`,c.disabled&&!c.disabledInteractive?-1:c.tabIndex)(`disabled`,c.disabled&&!c.disabledInteractive),ei$1(`id`,c.buttonId)(`name`,c.name)(`aria-label`,c.ariaLabel)(`aria-labelledby`,c._getAriaLabelledBy())(`aria-describedby`,c.ariaDescribedby)(`aria-required`,c.required||null)(`aria-checked`,c.checked)(`aria-disabled`,c.disabled&&c.disabledInteractive?`true`:null),Zo(9),Xg(`matRippleTrigger`,T)(`matRippleDisabled`,c.disableRipple||c.disabled)(`matRippleCentered`,!0),Zo(),ni$1(c.hideIcon?-1:11),Zo(),Xg(`for`,c.buttonId),ei$1(`id`,c._labelId)}},dependencies:[w3,Ys],styles:[`.mdc-switch {
  align-items: center;
  background: none;
  border: none;
  cursor: pointer;
  display: inline-flex;
  flex-shrink: 0;
  margin: 0;
  outline: none;
  overflow: visible;
  padding: 0;
  position: relative;
  width: var(--%NS%mat-slide-toggle-track-width, 52px);
}
.mdc-switch.mdc-switch--disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-switch.mat-mdc-slide-toggle-disabled-interactive {
  pointer-events: auto;
}

.mdc-switch__track {
  overflow: hidden;
  position: relative;
  width: 100%;
  height: var(--%NS%mat-slide-toggle-track-height, 32px);
  border-radius: var(--%NS%mat-slide-toggle-track-shape, var(--%NS%mat-sys-corner-full));
}
.mdc-switch--disabled.mdc-switch .mdc-switch__track {
  opacity: var(--%NS%mat-slide-toggle-disabled-track-opacity, 0.12);
}
.mdc-switch__track::before, .mdc-switch__track::after {
  border: 1px solid transparent;
  border-radius: inherit;
  box-sizing: border-box;
  content: "";
  height: 100%;
  left: 0;
  position: absolute;
  width: 100%;
  border-width: var(--%NS%mat-slide-toggle-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-track-outline-color, var(--%NS%mat-sys-outline));
}
.mdc-switch--selected .mdc-switch__track::before, .mdc-switch--selected .mdc-switch__track::after {
  border-width: var(--%NS%mat-slide-toggle-selected-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-selected-track-outline-color, transparent);
}
.mdc-switch--disabled .mdc-switch__track::before, .mdc-switch--disabled .mdc-switch__track::after {
  border-width: var(--%NS%mat-slide-toggle-disabled-unselected-track-outline-width, 2px);
  border-color: var(--%NS%mat-slide-toggle-disabled-unselected-track-outline-color, var(--%NS%mat-sys-on-surface));
}
@media (forced-colors: active) {
  .mdc-switch__track {
    border-color: currentColor;
  }
}
.mdc-switch__track::before {
  transition: transform 75ms 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: translateX(0);
  background: var(--%NS%mat-slide-toggle-unselected-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--selected .mdc-switch__track::before {
  transition: transform 75ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  transform: translateX(100%);
}
[dir=rtl] .mdc-switch--selected .mdc-switch--selected .mdc-switch__track::before {
  transform: translateX(-100%);
}
.mdc-switch--selected .mdc-switch__track::before {
  opacity: var(--%NS%mat-slide-toggle-hidden-track-opacity, 0);
  transition: var(--%NS%mat-slide-toggle-hidden-track-transition, opacity 75ms);
}
.mdc-switch--unselected .mdc-switch__track::before {
  opacity: var(--%NS%mat-slide-toggle-visible-track-opacity, 1);
  transition: var(--%NS%mat-slide-toggle-visible-track-transition, opacity 75ms);
}
.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-hover-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-focus-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch:enabled:active .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-track-color, var(--%NS%mat-sys-surface-variant));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__track::before, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__track::before, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__track::before, .mdc-switch.mdc-switch--disabled .mdc-switch__track::before {
  background: var(--%NS%mat-slide-toggle-disabled-unselected-track-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch__track::after {
  transform: translateX(-100%);
  background: var(--%NS%mat-slide-toggle-selected-track-color, var(--%NS%mat-sys-primary));
}
[dir=rtl] .mdc-switch__track::after {
  transform: translateX(100%);
}
.mdc-switch--selected .mdc-switch__track::after {
  transform: translateX(0);
}
.mdc-switch--selected .mdc-switch__track::after {
  opacity: var(--%NS%mat-slide-toggle-visible-track-opacity, 1);
  transition: var(--%NS%mat-slide-toggle-visible-track-transition, opacity 75ms);
}
.mdc-switch--unselected .mdc-switch__track::after {
  opacity: var(--%NS%mat-slide-toggle-hidden-track-opacity, 0);
  transition: var(--%NS%mat-slide-toggle-hidden-track-transition, opacity 75ms);
}
.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-track-color, var(--%NS%mat-sys-primary));
}
.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-track-color, var(--%NS%mat-sys-primary));
}
.mdc-switch:enabled:active .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-track-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__track::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__track::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__track::after, .mdc-switch.mdc-switch--disabled .mdc-switch__track::after {
  background: var(--%NS%mat-slide-toggle-disabled-selected-track-color, var(--%NS%mat-sys-on-surface));
}

.mdc-switch__handle-track {
  height: 100%;
  pointer-events: none;
  position: absolute;
  top: 0;
  transition: transform 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  left: 0;
  right: auto;
  transform: translateX(0);
  width: calc(100% - var(--%NS%mat-slide-toggle-handle-width));
}
[dir=rtl] .mdc-switch__handle-track {
  left: auto;
  right: 0;
}
.mdc-switch--selected .mdc-switch__handle-track {
  transform: translateX(100%);
}
[dir=rtl] .mdc-switch--selected .mdc-switch__handle-track {
  transform: translateX(-100%);
}

.mdc-switch__handle {
  display: flex;
  pointer-events: auto;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  left: 0;
  right: auto;
  transition: width 75ms cubic-bezier(0.4, 0, 0.2, 1), height 75ms cubic-bezier(0.4, 0, 0.2, 1), margin 75ms cubic-bezier(0.4, 0, 0.2, 1);
  width: var(--%NS%mat-slide-toggle-handle-width);
  height: var(--%NS%mat-slide-toggle-handle-height);
  border-radius: var(--%NS%mat-slide-toggle-handle-shape, var(--%NS%mat-sys-corner-full));
}
[dir=rtl] .mdc-switch__handle {
  left: auto;
  right: 0;
}
.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-unselected-handle-size, 16px);
  height: var(--%NS%mat-slide-toggle-unselected-handle-size, 16px);
  margin: var(--%NS%mat-slide-toggle-unselected-handle-horizontal-margin, 0 8px);
}
.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle:has(.mdc-switch__icons) {
  margin: var(--%NS%mat-slide-toggle-unselected-with-icon-handle-horizontal-margin, 0 4px);
}
.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-selected-handle-size, 24px);
  height: var(--%NS%mat-slide-toggle-selected-handle-size, 24px);
  margin: var(--%NS%mat-slide-toggle-selected-handle-horizontal-margin, 0 24px);
}
.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle:has(.mdc-switch__icons) {
  margin: var(--%NS%mat-slide-toggle-selected-with-icon-handle-horizontal-margin, 0 24px);
}
.mat-mdc-slide-toggle .mdc-switch__handle:has(.mdc-switch__icons) {
  width: var(--%NS%mat-slide-toggle-with-icon-handle-size, 24px);
  height: var(--%NS%mat-slide-toggle-with-icon-handle-size, 24px);
}
.mat-mdc-slide-toggle .mdc-switch:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  width: var(--%NS%mat-slide-toggle-pressed-handle-size, 28px);
  height: var(--%NS%mat-slide-toggle-pressed-handle-size, 28px);
}
.mat-mdc-slide-toggle .mdc-switch--%NS%selected:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  margin: var(--%NS%mat-slide-toggle-selected-pressed-handle-horizontal-margin, 0 22px);
}
.mat-mdc-slide-toggle .mdc-switch--%NS%unselected:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  margin: var(--%NS%mat-slide-toggle-unselected-pressed-handle-horizontal-margin, 0 2px);
}
.mdc-switch--disabled.mdc-switch--selected .mdc-switch__handle::after {
  opacity: var(--%NS%mat-slide-toggle-disabled-selected-handle-opacity, 1);
}
.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__handle::after {
  opacity: var(--%NS%mat-slide-toggle-disabled-unselected-handle-opacity, 0.38);
}
.mdc-switch__handle::before, .mdc-switch__handle::after {
  border: 1px solid transparent;
  border-radius: inherit;
  box-sizing: border-box;
  content: "";
  width: 100%;
  height: 100%;
  left: 0;
  position: absolute;
  top: 0;
  transition: background-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1), border-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  z-index: -1;
}
@media (forced-colors: active) {
  .mdc-switch__handle::before, .mdc-switch__handle::after {
    border-color: currentColor;
  }
}
.mdc-switch--%NS%selected:enabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-handle-color, var(--%NS%mat-sys-on-primary));
}
.mdc-switch--%NS%selected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-handle-color, var(--%NS%mat-sys-primary-container));
}
.mdc-switch--%NS%selected:enabled:focus:not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-handle-color, var(--%NS%mat-sys-primary-container));
}
.mdc-switch--%NS%selected:enabled:active .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-handle-color, var(--%NS%mat-sys-primary-container));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:hover:not(:focus):not(:active) .mdc-switch__handle::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:focus:not(:active) .mdc-switch__handle::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--%NS%selected:active .mdc-switch__handle::after, .mdc-switch--selected.mdc-switch--disabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-disabled-selected-handle-color, var(--%NS%mat-sys-surface));
}
.mdc-switch--%NS%unselected:enabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-handle-color, var(--%NS%mat-sys-outline));
}
.mdc-switch--%NS%unselected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-hover-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--%NS%unselected:enabled:focus:not(:active) .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-focus-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--%NS%unselected:enabled:active .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-handle-color, var(--%NS%mat-sys-on-surface-variant));
}
.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__handle::after {
  background: var(--%NS%mat-slide-toggle-disabled-unselected-handle-color, var(--%NS%mat-sys-on-surface));
}
.mdc-switch__handle::before {
  background: var(--%NS%mat-slide-toggle-handle-surface-color);
}

.mdc-switch__shadow {
  border-radius: inherit;
  bottom: 0;
  left: 0;
  position: absolute;
  right: 0;
  top: 0;
}
.mdc-switch:enabled .mdc-switch__shadow {
  box-shadow: var(--%NS%mat-slide-toggle-handle-elevation-shadow);
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:hover:not(:focus):not(:active) .mdc-switch__shadow, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:focus:not(:active) .mdc-switch__shadow, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:active .mdc-switch__shadow, .mdc-switch.mdc-switch--disabled .mdc-switch__shadow {
  box-shadow: var(--%NS%mat-slide-toggle-disabled-handle-elevation-shadow);
}

.mdc-switch__ripple {
  left: 50%;
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: -1;
  width: var(--%NS%mat-slide-toggle-state-layer-size, 40px);
  height: var(--%NS%mat-slide-toggle-state-layer-size, 40px);
}
.mdc-switch__ripple::after {
  content: "";
  opacity: 0;
}
.mdc-switch--disabled .mdc-switch__ripple::after {
  display: none;
}
.mat-mdc-slide-toggle-disabled-interactive .mdc-switch__ripple::after {
  display: block;
}
.mdc-switch:hover .mdc-switch__ripple::after {
  transition: 75ms opacity cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:focus .mdc-switch__ripple::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:active .mdc-switch__ripple::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--%NS%disabled:enabled:hover:not(:focus) .mdc-switch__ripple::after, .mdc-switch--%NS%unselected:enabled:hover:not(:focus) .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-hover-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mdc-switch--%NS%unselected:enabled:focus .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-focus-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mdc-switch--%NS%unselected:enabled:active .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-unselected-pressed-state-layer-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-slide-toggle-unselected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
  transition: opacity 75ms linear;
}
.mdc-switch--%NS%selected:enabled:hover:not(:focus) .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-hover-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-hover-state-layer-opacity, var(--%NS%mat-sys-hover-state-layer-opacity));
}
.mdc-switch--%NS%selected:enabled:focus .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-focus-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-focus-state-layer-opacity, var(--%NS%mat-sys-focus-state-layer-opacity));
}
.mdc-switch--%NS%selected:enabled:active .mdc-switch__ripple::after {
  background: var(--%NS%mat-slide-toggle-selected-pressed-state-layer-color, var(--%NS%mat-sys-primary));
  opacity: var(--%NS%mat-slide-toggle-selected-pressed-state-layer-opacity, var(--%NS%mat-sys-pressed-state-layer-opacity));
  transition: opacity 75ms linear;
}

.mdc-switch__icons {
  position: relative;
  height: 100%;
  width: 100%;
  z-index: 1;
  transform: translateZ(0);
}
.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__icons {
  opacity: var(--%NS%mat-slide-toggle-disabled-unselected-icon-opacity, 0.38);
}
.mdc-switch--disabled.mdc-switch--selected .mdc-switch__icons {
  opacity: var(--%NS%mat-slide-toggle-disabled-selected-icon-opacity, 0.38);
}

.mdc-switch__icon {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
  opacity: 0;
  transition: opacity 30ms 0ms cubic-bezier(0.4, 0, 1, 1);
}
.mdc-switch--unselected .mdc-switch__icon {
  width: var(--%NS%mat-slide-toggle-unselected-icon-size, 16px);
  height: var(--%NS%mat-slide-toggle-unselected-icon-size, 16px);
  fill: var(--%NS%mat-slide-toggle-unselected-icon-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__icon {
  fill: var(--%NS%mat-slide-toggle-disabled-unselected-icon-color, var(--%NS%mat-sys-surface-variant));
}
.mdc-switch--selected .mdc-switch__icon {
  width: var(--%NS%mat-slide-toggle-selected-icon-size, 16px);
  height: var(--%NS%mat-slide-toggle-selected-icon-size, 16px);
  fill: var(--%NS%mat-slide-toggle-selected-icon-color, var(--%NS%mat-sys-on-primary-container));
}
.mdc-switch--selected.mdc-switch--disabled .mdc-switch__icon {
  fill: var(--%NS%mat-slide-toggle-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface));
}

.mdc-switch--selected .mdc-switch__icon--on,
.mdc-switch--unselected .mdc-switch__icon--off {
  opacity: 1;
  transition: opacity 45ms 30ms cubic-bezier(0, 0, 0.2, 1);
}

.mat-mdc-slide-toggle {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  -webkit-tap-highlight-color: transparent;
  outline: 0;
}
.mat-mdc-slide-toggle .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple,
.mat-mdc-slide-toggle .mdc-switch__ripple::after {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}
.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple:not(:empty),
.mat-mdc-slide-toggle .mdc-switch__ripple::after:not(:empty) {
  transform: translateZ(0);
}
.mat-mdc-slide-toggle.mat-mdc-slide-toggle-focused .mat-focus-indicator::before {
  content: "";
}
.mat-mdc-slide-toggle .mat-internal-form-field {
  color: var(--%NS%mat-slide-toggle-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-slide-toggle-label-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-slide-toggle-label-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-slide-toggle-label-text-size, var(--%NS%mat-sys-body-medium-size));
  letter-spacing: var(--%NS%mat-slide-toggle-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
  font-weight: var(--%NS%mat-slide-toggle-label-text-weight, var(--%NS%mat-sys-body-medium-weight));
}
.mat-mdc-slide-toggle .mat-ripple-element {
  opacity: 0.12;
}
.mat-mdc-slide-toggle .mat-focus-indicator::before {
  border-radius: 50%;
}
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle-track,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__icon,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::before,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::after,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::before,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::after {
  transition: none;
}
.mat-mdc-slide-toggle .mdc-switch:enabled + .mdc-label {
  cursor: pointer;
}
.mat-mdc-slide-toggle .mdc-switch--disabled + label {
  color: var(--%NS%mat-slide-toggle-disabled-label-text-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-slide-toggle label:empty {
  display: none;
}

.mat-slide-toggle-full-width {
  width: 100%;
}
.mat-slide-toggle-full-width .mat-internal-form-field {
  width: 100%;
  justify-content: space-between;
}
.mat-slide-toggle-full-width .mat-internal-form-field label {
  margin: 0;
  flex-grow: 1;
  text-align: end;
}
.mat-slide-toggle-full-width .mdc-form-field--align-end label {
  text-align: start;
}

.mat-mdc-slide-toggle-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--%NS%mat-slide-toggle-touch-target-size, 48px);
  width: 100%;
  transform: translate(-50%, -50%);
  display: var(--%NS%mat-slide-toggle-touch-target-display, block);
}
[dir=rtl] .mat-mdc-slide-toggle-touch-target {
  left: auto;
  right: 50%;
  transform: translate(50%, -50%);
}
`],encapsulation:2})})()}return a})();var Ja=(()=>{class a{static ɵfac=function(n){return new(n||a)};static ɵmod=Ce({type:a});static ɵinj=ye({imports:[la,ec]})}return a})();var Lt=`/api/compras`;var Gt=class a{http=m(zy);obter(t){return this.http.get(`${Lt}/${t}/`)}criar(t){return this.http.post(`${Lt}/`,t)}atualizar(t,e){return this.http.patch(`${Lt}/${t}/`,e)}excluir(t){return this.http.delete(`${Lt}/${t}/`)}ajustarParcela(t,e){return this.http.patch(`/api/lancamentos/${t}/`,{valor:e})}static ɵfac=function(e){return new(e||a)};static ɵprov=O({token:a,factory:a.ɵfac,providedIn:`root`})};var Xt=`/api/estornos`;var jt=class a{http=m(zy);obter(t){return this.http.get(`${Xt}/${t}/`)}criar(t){return this.http.post(`${Xt}/`,t)}atualizar(t,e){return this.http.patch(`${Xt}/${t}/`,e)}excluir(t){return this.http.delete(`${Xt}/${t}/`)}static ɵfac=function(e){return new(e||a)};static ɵprov=O({token:a,factory:a.ɵfac,providedIn:`root`})};var Ht=`/api/familias`;var Je=class a{http=m(zy);obter(t){return this.http.get(`${Ht}/${t}/`)}criar(t){return this.http.post(`${Ht}/`,t)}alterar(t,e){return this.http.post(`${Ht}/${t}/alterar/`,e)}encerrar(t,e){return this.http.post(`${Ht}/${t}/encerrar/`,{a_partir_de:e})}static ɵfac=function(e){return new(e||a)};static ɵprov=O({token:a,factory:a.ɵfac,providedIn:`root`})};var Ut=class{source;value;constructor(t,e){this.source=t,this.value=e}};var gn={provide:Ue,useExisting:ls(()=>sa),multi:!0};var Ka=new b(`MatRadioGroup`);var hn=new b(`mat-radio-default-options`,{providedIn:`root`,factory:()=>({color:`accent`,disabledInteractive:!1})});var sa=(()=>{class a{_changeDetector=m($b);_value=null;_name=m(df).getId(`mat-radio-group-`);_selected=null;_isInitialized=!1;_labelPosition=`after`;_disabled=!1;_required=!1;_buttonChanges;_controlValueAccessorChangeFn=()=>{};onTouched=()=>{};change=new xe;_radios;color;get name(){return this._name}set name(e){this._name=e,this._updateRadioButtonNames()}get labelPosition(){return this._labelPosition}set labelPosition(e){this._labelPosition=e===`before`?`before`:`after`,this._markRadiosForCheck()}get value(){return this._value}set value(e){this._value!==e&&(this._value=e,this._updateSelectedRadioFromValue(),this._checkSelectedRadioButton())}_checkSelectedRadioButton(){this._selected&&!this._selected.checked&&(this._selected.checked=!0)}get selected(){return this._selected}set selected(e){this._selected=e,this.value=e?e.value:null,this._checkSelectedRadioButton()}get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._markRadiosForCheck()}get required(){return this._required}set required(e){this._required=e,this._markRadiosForCheck()}get disabledInteractive(){return this._disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e,this._markRadiosForCheck()}_disabledInteractive=!1;ngAfterContentInit(){this._isInitialized=!0,this._buttonChanges=this._radios.changes.subscribe(()=>{this.selected&&!this._radios.find(e=>e===this.selected)&&(this._selected=null)})}ngOnDestroy(){this._buttonChanges?.unsubscribe()}_touch(){this.onTouched&&this.onTouched()}_updateRadioButtonNames(){this._radios&&this._radios.forEach(e=>{e.name=this.name,e._markForCheck()})}_updateSelectedRadioFromValue(){let e=this._selected!==null&&this._selected.value===this._value;this._radios&&!e&&(this._selected=null,this._radios.forEach(n=>{n.checked=this.value===n.value,n.checked&&(this._selected=n)}))}_emitChangeEvent(){this._isInitialized&&this.change.emit(new Ut(this._selected,this._value))}_markRadiosForCheck(){this._radios&&this._radios.forEach(e=>e._markForCheck())}writeValue(e){this.value=e,this._changeDetector.markForCheck()}registerOnChange(e){this._controlValueAccessorChangeFn=e}registerOnTouched(e){this.onTouched=e}setDisabledState(e){this.disabled=e,this._changeDetector.markForCheck()}static ɵfac=function(n){return new(n||a)};static ɵdir=ke({type:a,selectors:[[`mat-radio-group`]],contentQueries:function(n,s,d){if(n&1&&sb(d,Qt,5),n&2){let f;TC(f=xC())&&(s._radios=f)}},hostAttrs:[`role`,`radiogroup`,1,`mat-mdc-radio-group`],inputs:{color:`color`,name:`name`,labelPosition:`labelPosition`,value:`value`,selected:`selected`,disabled:[2,`disabled`,`disabled`,pt],required:[2,`required`,`required`,pt],disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,pt]},outputs:{change:`change`},exportAs:[`matRadioGroup`],features:[Sb([gn,{provide:Ka,useExisting:a}])]})}return a})();var Qt=(()=>{class a{_elementRef=m(fe);_changeDetector=m($b);_focusMonitor=m($a);_radioDispatcher=m(Gn$1);_defaultOptions=m(hn,{optional:!0});_ngZone=m(L);_renderer=m(Wn$1);_uniqueId=m(df).getId(`mat-radio-`);_cleanupClick;id=this._uniqueId;name;ariaLabel;ariaLabelledby;ariaDescribedby;disableRipple=!1;tabIndex=0;get checked(){return this._checked}set checked(e){this._checked!==e&&(this._checked=e,e&&this.radioGroup&&this.radioGroup.value!==this.value?this.radioGroup.selected=this:!e&&this.radioGroup&&this.radioGroup.value===this.value&&(this.radioGroup.selected=null),e&&this._radioDispatcher.notify(this.id,this.name),this._changeDetector.markForCheck())}get value(){return this._value}set value(e){this._value!==e&&(this._value=e,this.radioGroup!==null&&(this.checked||(this.checked=this.radioGroup.value===e),this.checked&&(this.radioGroup.selected=this)))}get labelPosition(){return this._labelPosition||this.radioGroup&&this.radioGroup.labelPosition||`after`}set labelPosition(e){this._labelPosition=e}_labelPosition;get disabled(){return this._disabled||this.radioGroup!==null&&this.radioGroup.disabled}set disabled(e){this._setDisabled(e)}get required(){return this._required||this.radioGroup&&this.radioGroup.required}set required(e){e!==this._required&&this._changeDetector.markForCheck(),this._required=e}get color(){return this._color||this.radioGroup&&this.radioGroup.color||this._defaultOptions&&this._defaultOptions.color||`accent`}set color(e){this._color=e}_color;get disabledInteractive(){return this._disabledInteractive||this.radioGroup!==null&&this.radioGroup.disabledInteractive}set disabledInteractive(e){this._disabledInteractive=e}_disabledInteractive;change=new xe;radioGroup;get inputId(){return`${this.id||this._uniqueId}-input`}_checked=!1;_disabled=!1;_required=!1;_value=null;_removeUniqueSelectionListener=()=>{};_previousTabIndex;_inputElement;_rippleTrigger;_noopAnimations=Zr();_injector=m(q);constructor(){m(Bt).load(Cv);let e=m(Ka,{optional:!0}),n=m(new Rb(`tabindex`),{optional:!0});this.radioGroup=e,this._disabledInteractive=this._defaultOptions?.disabledInteractive??!1,n&&(this.tabIndex=Ad(n,0))}focus(e,n){n?this._focusMonitor.focusVia(this._inputElement,n,e):this._inputElement.nativeElement.focus(e)}_markForCheck(){this._changeDetector.markForCheck()}ngOnInit(){this.radioGroup&&(this.checked=this.radioGroup.value===this._value,this.checked&&(this.radioGroup.selected=this),this.name=this.radioGroup.name),this._removeUniqueSelectionListener=this._radioDispatcher.listen((e,n)=>{e!==this.id&&n===this.name&&(this.checked=!1)})}ngDoCheck(){this._updateTabIndex()}ngAfterViewInit(){this._updateTabIndex(),this._focusMonitor.monitor(this._elementRef,!0).subscribe(e=>{!e&&this.radioGroup&&this.radioGroup._touch()}),this._ngZone.runOutsideAngular(()=>{this._cleanupClick=this._renderer.listen(this._inputElement.nativeElement,`click`,this._onInputClick)})}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._removeUniqueSelectionListener()}_emitChangeEvent(){this.change.emit(new Ut(this,this._value))}_isRippleDisabled(){return this.disableRipple||this.disabled}_onInputInteraction(e){if(e.stopPropagation(),!this.checked&&!this.disabled){let n=this.radioGroup&&this.value!==this.radioGroup.value;this.checked=!0,this._emitChangeEvent(),this.radioGroup&&(this.radioGroup._controlValueAccessorChangeFn(this.value),n&&this.radioGroup._emitChangeEvent())}}_setDisabled(e){this._disabled!==e&&(this._disabled=e,this._changeDetector.markForCheck())}_onInputClick=e=>{this.disabled&&this.disabledInteractive&&e.preventDefault()};_updateTabIndex(){let e=this.radioGroup,n;if(!e||!e.selected||this.disabled?n=this.tabIndex:n=e.selected===this?this.tabIndex:-1,n!==this._previousTabIndex){let s=this._inputElement?.nativeElement;s&&(s.setAttribute(`tabindex`,n+``),this._previousTabIndex=n,zu(()=>{queueMicrotask(()=>{e&&e.selected&&e.selected!==this&&document.activeElement===s&&(e.selected?._inputElement.nativeElement.focus(),document.activeElement===s&&this._inputElement.nativeElement.blur())})},{injector:this._injector}))}}static ɵfac=function(n){return new(n||a)};static ɵcmp=(function(){let e=[`input`],n=[`formField`];return tt({type:a,selectors:[[`mat-radio-button`]],viewQuery:function(f,c){if(f&1&&ab(e,5)(n,7,fe),f&2){let T;TC(T=xC())&&(c._inputElement=T.first),TC(T=xC())&&(c._rippleTrigger=T.first)}},hostAttrs:[1,`mat-mdc-radio-button`],hostVars:19,hostBindings:function(f,c){f&1&&rb(`focus`,function(){return c._inputElement.nativeElement.focus()}),f&2&&(ei$1(`id`,c.id)(`tabindex`,null)(`aria-label`,null)(`aria-labelledby`,null)(`aria-describedby`,null),ln$1(`mat-primary`,c.color===`primary`)(`mat-accent`,c.color===`accent`)(`mat-warn`,c.color===`warn`)(`mat-mdc-radio-checked`,c.checked)(`mat-mdc-radio-disabled`,c.disabled)(`mat-mdc-radio-disabled-interactive`,c.disabledInteractive)(`_mat-animation-noopable`,c._noopAnimations))},inputs:{id:`id`,name:`name`,ariaLabel:[0,`aria-label`,`ariaLabel`],ariaLabelledby:[0,`aria-labelledby`,`ariaLabelledby`],ariaDescribedby:[0,`aria-describedby`,`ariaDescribedby`],disableRipple:[2,`disableRipple`,`disableRipple`,pt],tabIndex:[2,`tabIndex`,`tabIndex`,d=>d==null?0:Ad(d)],checked:[2,`checked`,`checked`,pt],value:`value`,labelPosition:`labelPosition`,disabled:[2,`disabled`,`disabled`,pt],required:[2,`required`,`required`,pt],color:`color`,disabledInteractive:[2,`disabledInteractive`,`disabledInteractive`,pt]},outputs:{change:`change`},exportAs:[`matRadioButton`],ngContentSelectors:[`*`],decls:13,vars:17,consts:[[`formField`,``],[`input`,``],[`mat-internal-form-field`,``,3,`labelPosition`,`for`],[1,`mdc-radio`],[1,`mat-mdc-radio-touch-target`],[`type`,`radio`,`aria-invalid`,`false`,1,`mdc-radio__native-control`,3,`change`,`id`,`checked`,`disabled`,`required`],[`aria-hidden`,`true`,1,`mdc-radio__background`],[1,`mdc-radio__outer-circle`],[1,`mdc-radio__inner-circle`],[`mat-ripple`,``,`aria-hidden`,`true`,1,`mat-radio-ripple`,`mat-focus-indicator`,3,`matRippleTrigger`,`matRippleDisabled`,`matRippleCentered`],[1,`mat-ripple-element`,`mat-radio-persistent-ripple`],[1,`mat-internal-form-field-label`,`mdc-label`]],template:function(f,c){f&1&&(ri$1(),ia(0,`label`,2,0)(2,`span`,3),Jg(3,`span`,4),ia(4,`input`,5,1),rb(`change`,function(Te){return c._onInputInteraction(Te)}),vd(),ia(6,`span`,6),Jg(7,`span`,7)(8,`span`,8),vd(),ia(9,`span`,9),Jg(10,`span`,10),vd()(),ia(11,`span`,11),kt(12),vd()()),f&2&&(Xg(`labelPosition`,c.labelPosition)(`for`,c.inputId),Zo(2),ln$1(`mdc-radio--disabled`,c.disabled),Zo(2),Xg(`id`,c.inputId)(`checked`,c.checked)(`disabled`,c.disabled&&!c.disabledInteractive)(`required`,c.required),ei$1(`name`,c.name)(`value`,c.value)(`aria-label`,c.ariaLabel)(`aria-labelledby`,c.ariaLabelledby)(`aria-describedby`,c.ariaDescribedby)(`aria-disabled`,c.disabled&&c.disabledInteractive?`true`:null),Zo(5),Xg(`matRippleTrigger`,c._rippleTrigger.nativeElement)(`matRippleDisabled`,c._isRippleDisabled())(`matRippleCentered`,!0))},dependencies:[w3,Ys],styles:[`.mat-mdc-radio-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-radio-button .mdc-radio {
  display: inline-block;
  position: relative;
  flex: 0 0 auto;
  box-sizing: content-box;
  width: 20px;
  height: 20px;
  will-change: opacity, transform, border-color, color;
  padding: calc((var(--%NS%mat-radio-state-layer-size, 40px) - 20px) / 2);
  cursor: pointer;
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:not([disabled]):not(:focus) ~ .mdc-radio__background::before {
  opacity: 0.04;
  transform: scale(1);
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:not([disabled]) ~ .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-hover-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-hover-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio:hover > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-hover-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio:active > .mdc-radio__native-control:enabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-pressed-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button .mdc-radio:active > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-pressed-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio:active > .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-pressed-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio__background {
  display: inline-block;
  position: relative;
  box-sizing: border-box;
  width: 20px;
  height: 20px;
}
.mat-mdc-radio-button .mdc-radio__background::before {
  position: absolute;
  transform: scale(0, 0);
  border-radius: 50%;
  opacity: 0;
  pointer-events: none;
  content: "";
  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);
  width: var(--%NS%mat-radio-state-layer-size, 40px);
  height: var(--%NS%mat-radio-state-layer-size, 40px);
  top: calc(-1 * (var(--%NS%mat-radio-state-layer-size, 40px) - 20px) / 2);
  left: calc(-1 * (var(--%NS%mat-radio-state-layer-size, 40px) - 20px) / 2);
}
.mat-mdc-radio-button .mdc-radio__outer-circle {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  border-width: 2px;
  border-style: solid;
  border-radius: 50%;
  transition: border-color 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
.mat-mdc-radio-button .mdc-radio__inner-circle {
  position: absolute;
  top: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  transform: scale(0);
  border-radius: 50%;
  transition: transform 90ms cubic-bezier(0.4, 0, 0.6, 1), background-color 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
@media (forced-colors: active) {
  .mat-mdc-radio-button .mdc-radio__inner-circle {
    background-color: CanvasText !important;
  }
}
.mat-mdc-radio-button .mdc-radio__native-control {
  position: absolute;
  margin: 0;
  padding: 0;
  opacity: 0;
  top: 0;
  right: 0;
  left: 0;
  cursor: inherit;
  z-index: 1;
  width: var(--%NS%mat-radio-state-layer-size, 40px);
  height: var(--%NS%mat-radio-state-layer-size, 40px);
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background, .mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background {
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 1), transform 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__outer-circle, .mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__outer-circle {
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle, .mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__inner-circle {
  transition: transform 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:focus + .mdc-radio__background::before {
  transform: scale(1);
  opacity: 0.12;
  transition: opacity 90ms cubic-bezier(0, 0, 0.2, 1), transform 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-unselected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-unselected-icon-opacity, 0.38);
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background {
  cursor: default;
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button .mdc-radio__native-control:disabled + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface, currentColor));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-icon-color, var(--%NS%mat-sys-on-surface-variant));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:focus:checked + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-selected-focus-icon-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button .mdc-radio__native-control:enabled:focus:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-selected-focus-icon-color, var(--%NS%mat-sys-primary, currentColor));
}
.mat-mdc-radio-button .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle {
  transform: scale(0.5);
  transition: transform 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled {
  pointer-events: auto;
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:not(:checked) + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-unselected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-unselected-icon-opacity, 0.38);
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--%NS%disabled:hover .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__outer-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:checked:focus + .mdc-radio__background > .mdc-radio__outer-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control + .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--%NS%disabled:hover .mdc-radio__native-control:checked + .mdc-radio__background > .mdc-radio__inner-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control:checked:focus + .mdc-radio__background > .mdc-radio__inner-circle,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__native-control + .mdc-radio__background > .mdc-radio__inner-circle {
  background-color: var(--%NS%mat-radio-disabled-selected-icon-color, var(--%NS%mat-sys-on-surface, currentColor));
  opacity: var(--%NS%mat-radio-disabled-selected-icon-opacity, 0.38);
}
.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__background::before,
.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__outer-circle,
.mat-mdc-radio-button._mat-animation-noopable .mdc-radio__inner-circle {
  transition: none !important;
}
.mat-mdc-radio-button .mat-internal-form-field-label:empty {
  display: none;
}
.mat-mdc-radio-button .mdc-radio__background::before {
  background-color: var(--%NS%mat-radio-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button.mat-mdc-radio-checked .mat-ripple-element,
.mat-mdc-radio-button.mat-mdc-radio-checked .mdc-radio__background::before {
  background-color: var(--%NS%mat-radio-checked-ripple-color, var(--%NS%mat-sys-primary));
}
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mat-ripple-element,
.mat-mdc-radio-button.mat-mdc-radio-disabled-interactive .mdc-radio--disabled .mdc-radio__background::before {
  background-color: var(--%NS%mat-radio-ripple-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button .mat-internal-form-field {
  color: var(--%NS%mat-radio-label-text-color, var(--%NS%mat-sys-on-surface));
  font-family: var(--%NS%mat-radio-label-text-font, var(--%NS%mat-sys-body-medium-font));
  line-height: var(--%NS%mat-radio-label-text-line-height, var(--%NS%mat-sys-body-medium-line-height));
  font-size: var(--%NS%mat-radio-label-text-size, var(--%NS%mat-sys-body-medium-size));
  letter-spacing: var(--%NS%mat-radio-label-text-tracking, var(--%NS%mat-sys-body-medium-tracking));
  font-weight: var(--%NS%mat-radio-label-text-weight, var(--%NS%mat-sys-body-medium-weight));
  cursor: pointer;
}
.mat-mdc-radio-button .mdc-radio--disabled + .mat-internal-form-field-label {
  color: var(--%NS%mat-radio-disabled-label-color, color-mix(in srgb, var(--%NS%mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-radio-button .mat-radio-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: 50%;
}
.mat-mdc-radio-button .mat-radio-ripple > .mat-ripple-element {
  opacity: 0.14;
}
.mat-mdc-radio-button .mat-radio-ripple::before {
  border-radius: 50%;
}
.mat-mdc-radio-button .mdc-radio > .mdc-radio__native-control:focus:enabled:not(:checked) ~ .mdc-radio__background > .mdc-radio__outer-circle {
  border-color: var(--%NS%mat-radio-unselected-focus-icon-color, var(--%NS%mat-sys-on-surface));
}
.mat-mdc-radio-button.cdk-focused .mat-focus-indicator::before {
  content: "";
}

.mat-mdc-radio-disabled {
  cursor: default;
  pointer-events: none;
}
.mat-mdc-radio-disabled.mat-mdc-radio-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-radio-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--%NS%mat-radio-touch-target-size, 48px);
  width: var(--%NS%mat-radio-touch-target-size, 48px);
  transform: translate(-50%, -50%);
  display: var(--%NS%mat-radio-touch-target-display, block);
}
[dir=rtl] .mat-mdc-radio-touch-target {
  left: auto;
  right: 50%;
  transform: translate(50%, -50%);
}
`],encapsulation:2})})()}return a})();var en=(()=>{class a{static ɵfac=function(n){return new(n||a)};static ɵmod=Ce({type:a});static ɵinj=ye({imports:[xv,Qt,ec]})}return a})();var da=12;function st(a=``){return new Oe(a,{nonNullable:!0,validators:[Ne.required,Ne.maxLength(60)]})}function Zt(a){let t=a.findIndex(e=>e.administrador);return{nomes:new vt(a.map(e=>st(e.nome))),administrador:new Oe(t===-1?null:t)}}function Wt({nomes:a,administrador:t}){return a.controls.map((e,n)=>({nome:e.value.trim(),administrador:n===t.value}))}function tn(a,t,e){let n=a.length,s=(f(t,e)%n+n)%n;return[...a.slice(s),...a.slice(0,s)]}function yn(a,t){a&1&&(ia(0,`mat-hint`),QC(1),lS(2,`competencia`),vd()),a&2&&(Zo(),wd(`Paga em `,dS(2,1,t)))}function Cn(a,t){a&1&&(ia(0,`mat-error`),QC(1,`Informe o nome.`),vd())}function xn(a,t){if(a&1){let e=wC();ia(0,`div`,4)(1,`mat-form-field`,6)(2,`mat-label`),QC(3),vd(),ia(4,`input`,7),Qw(),vd(),ti$1(5,yn,3,3,`mat-hint`),ti$1(6,Cn,2,0,`mat-error`),vd(),ia(7,`mat-radio-button`,8),QC(8,`Eu`),vd(),ia(9,`button`,9),rb(`click`,function(){let s=Hp(e).$index,d=IC();return Up(d.mover(s,-1))}),ia(10,`mat-icon`),QC(11,`arrow_upward`),vd()(),ia(12,`button`,9),rb(`click`,function(){let s=Hp(e).$index,d=IC();return Up(d.mover(s,1))}),ia(13,`mat-icon`),QC(14,`arrow_downward`),vd()()()}if(a&2){let e,n=t.$implicit,s=t.$index,d=t.$count,f=IC();Zo(3),wd(``,s+1,`º mês`),Zo(),Xg(`formControl`,n),Jw(),Zo(),ni$1((e=f.mesDe(s))?5:-1,e),Zo(),ni$1(n.hasError(`required`)?6:-1),Zo(),Xg(`value`,s),ei$1(`title`,`Administro: sem rendimento no meu mês`),Zo(2),Xg(`disabled`,s===0),ei$1(`aria-label`,`Subir o `+(s+1)+`º`),Zo(3),Xg(`disabled`,s===d-1),ei$1(`aria-label`,`Descer o `+(s+1)+`º`)}}var Ke=class a{form=Hb.required();inicio=Hb(null);maximo=da;mesDe(t){let e=this.inicio();return e&&/^\d{4}-\d{2}$/.test(e)?u(e,t):null}definirQuantidade(t){let{nomes:e,administrador:n}=this.form(),s=Math.trunc(Number(t));if(!(!Number.isFinite(s)||s<1||s>da)){for(;e.length<s;)e.push(st());for(;e.length>s;)e.removeAt(e.length-1);(n.value??-1)>=s&&n.setValue(null),e.markAsDirty()}}mover(t,e){let{nomes:n,administrador:s}=this.form(),d=t+e;if(d<0||d>=n.length)return;let f=n.at(t);n.removeAt(t),n.insert(d,f),s.value===t?s.setValue(d):s.value===d&&s.setValue(t),n.markAsDirty()}static ɵfac=function(e){return new(e||a)};static ɵcmp=tt({type:a,selectors:[[`app-membros-da-familia`]],inputs:{form:[1,`form`],inicio:[1,`inicio`]},decls:12,vars:4,consts:[[`quantidade`,``],[1,`membros__quantidade`],[`matInput`,``,`type`,`number`,`min`,`1`,3,`input`,`max`,`value`],[`aria-label`,`Quem administra a família`,1,`membros`,3,`formControl`],[1,`membros__membro`],[1,`membros__dica`],[1,`membros__nome`],[`matInput`,``,1,`membros__campo`,3,`formControl`],[3,`value`],[`mat-icon-button`,``,`type`,`button`,3,`click`,`disabled`]],template:function(e,n){if(e&1){let s=wC();ia(0,`mat-form-field`,1)(1,`mat-label`),QC(2,`Quantidade de membros`),vd(),ia(3,`input`,2,0),rb(`input`,function(){Hp(s);let f=MC(4);return Up(n.definirQuantidade(f.value))}),vd(),ia(5,`mat-hint`),QC(6),vd()(),ia(7,`mat-radio-group`,3),Qw(),gC(8,xn,15,10,`div`,4,hC),vd(),ia(10,`p`,5),QC(11,` Cada m\xEAs um membro paga, nesta ordem, e o valor dele entra nos rendimentos. Marque "Eu" no seu nome: no seu m\xEAs n\xE3o h\xE1 o que receber.
`),vd()}e&2&&(Zo(3),Xg(`max`,n.maximo)(`value`,n.form().nomes.length),Zo(3),wd(`De 1 a `,n.maximo,`.`),Zo(),Xg(`formControl`,n.form().administrador),Jw(),Zo(),bC(n.form().nomes.controls))},dependencies:[Pr,hn$1,Ir,Xi$1,tG,Zx,Ot,Qn$1,At,Vt,nr$1,Mt,wt,Ga,Ha,en,sa,Qt,ga],styles:[`[_nghost-%COMP%]{display:flex;flex-direction:column;gap:4px}.membros__quantidade[_ngcontent-%COMP%]{max-width:200px}.membros[_ngcontent-%COMP%]{display:flex;flex-direction:column}.membros__membro[_ngcontent-%COMP%]{display:flex;align-items:center;gap:4px}.membros__nome[_ngcontent-%COMP%]{flex:1}.membros__dica[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-small);color:var(--%NS%mat-sys-on-surface-variant);margin:0}`]})};var on=(a,t)=>t.id;function wn(a,t){if(a&1&&(ia(0,`mat-option`,7),QC(1),vd()),a&2){let e=t.$implicit;Xg(`value`,e.id),Zo(),yb(e.nome)}}function kn(a,t){a&1&&(ia(0,`mat-error`),QC(1,`Escolha a fonte.`),vd())}function Sn(a,t){a&1&&(ia(0,`mat-hint`),QC(1,`Ex.: Apple icloud`),vd())}function Mn(a,t){if(a&1&&(ia(0,`mat-error`),QC(1),vd()),a&2){let e=IC();Zo(),yb(e.familia()?`Informe a família.`:`Informe a descrição.`)}}function En(a,t){a&1&&(ia(0,`mat-error`),QC(1,`Data inválida.`),vd())}function Nn(a,t){a&1&&(ia(0,`mat-error`),QC(1,`Informe a data.`),vd())}function In(a,t){if(a&1&&(ia(0,`mat-form-field`)(1,`mat-label`),QC(2),vd(),ia(3,`input`,24),Qw(),vd(),Jg(4,`mat-datepicker-toggle`,11)(5,`mat-datepicker`,25,1),ti$1(7,En,2,0,`mat-error`)(8,Nn,2,0,`mat-error`),vd()),a&2){let e=MC(6),n=IC();Zo(2),yb(n.familia()?`Data da 1ª cobrança`:`Data da compra`),Zo(),Xg(`matDatepicker`,e),Jw(),Zo(),Xg(`for`,e),Zo(3),ni$1(n.form.controls.data.hasError(`matDatepickerParse`)?7:n.form.controls.data.hasError(`required`)?8:-1)}}function Dn(a,t){if(a&1&&(ia(0,`mat-hint`),QC(1),lS(2,`competencia`),vd()),a&2){let e=IC();Zo(),wd(`Sugerida: `,dS(2,1,e))}}function Fn(a,t){if(a&1&&ti$1(0,Dn,3,3,`mat-hint`),a&2){let e=IC();ni$1(t!==e.form.controls.competencia.value?0:-1)}}function Pn(a,t){a&1&&(ia(0,`mat-error`),QC(1,`Mês inválido.`),vd())}function An(a,t){a&1&&(ia(0,`mat-error`),QC(1,`Informe a competência.`),vd())}function Tn(a,t){a&1&&(ia(0,`mat-slide-toggle`,26),Qw(),QC(1,`Família`),vd(),ia(2,`mat-slide-toggle`,27),Qw(),QC(3,`Estorno`),vd()),a&2&&(Jw(),Zo(2),Jw())}function On(a,t){a&1&&(ia(0,`mat-slide-toggle`,14),Qw(),QC(1,`Compra parcelada`),vd()),a&2&&Jw()}function Vn(a,t){a&1&&(ia(0,`mat-hint`),QC(1,`Entra negativo na fatura.`),vd())}function zn(a,t){a&1&&(ia(0,`mat-error`),QC(1,`Valor inválido (ex.: 1.234,56).`),vd())}function Rn(a,t){a&1&&(ia(0,`mat-error`),QC(1,`De 2 a 120.`),vd())}function Bn(a,t){if(a&1&&(ia(0,`mat-form-field`,16)(1,`mat-label`),QC(2,`Parcelas`),vd(),ia(3,`input`,28),Qw(),vd(),ti$1(4,Rn,2,0,`mat-error`),vd()),a&2){let e=IC();Zo(3),Jw(),Zo(),ni$1(e.form.controls.n_parcelas.invalid?4:-1)}}function qn(a,t){if(a&1&&Jg(0,`app-membros-da-familia`,17),a&2){let e=IC();Xg(`form`,e.membros)(`inicio`,e.form.controls.competencia.value)}}function $n(a,t){a&1&&(ia(0,`mat-hint`),QC(1,`Confirmada pela fatura.`),vd())}function Ln(a,t){if(a&1&&(QC(0),lS(1,`currency`)),a&2){let e=IC();wd(` 2ª: `,dS(1,1,e.segunda),` · `)}}function Gn(a,t){if(a&1&&(ia(0,`mat-hint`),ti$1(1,Ln,2,3),QC(2),lS(3,`currency`),vd()),a&2){let e=t;Zo(),ni$1(e.segunda?1:-1),Zo(),vb(` `,e.quantidade,` × `,dS(3,3,e.valor),` `)}}function Xn(a,t){if(a&1&&(ia(0,`p`,30),QC(1),vd()),a&2){let e=IC(2);Zo(),wd(`1ª parcela: `,e.form.getError(`primeiraParcela`))}}function jn(a,t){if(a&1&&(ia(0,`mat-form-field`)(1,`mat-label`),QC(2,`Valor da 1ª parcela (R$)`),vd(),ia(3,`input`,29),Qw(),vd(),ti$1(4,$n,2,0,`mat-hint`)(5,Gn,4,5,`mat-hint`),vd(),ti$1(6,Xn,2,1,`p`,30)),a&2){let e,n=IC();Zo(3),Jw(),Zo(),ni$1(n.form.controls.valor_primeira.disabled?4:(e=n.demaisParcelas())?5:-1,e),Zo(2),ni$1(n.form.hasError(`primeiraParcela`)&&n.form.controls.valor_primeira.touched?6:-1)}}function Hn(a,t){if(a&1){let e=wC();ia(0,`div`,32)(1,`span`),QC(2),vd(),ia(3,`span`),QC(4),lS(5,`competencia`),vd(),ia(6,`input`,34,2),rb(`keydown.enter`,function(s){let d=Hp(e).$implicit,f=MC(7),c=IC(3);return s.preventDefault(),Up(c.ajustarParcela(d,f.value))})(`blur`,function(){let s=Hp(e).$implicit,d=MC(7),f=IC(3);return Up(f.ajustarParcela(s,d.value))}),vd(),ia(8,`span`,35),QC(9),vd()()}if(a&2){let e=t.$implicit,n=IC(2),s=IC();Zo(2),vb(``,e.parcela,`/`,n.n_parcelas),Zo(2),yb(dS(5,6,e.competencia)),Zo(2),Xg(`value`,s.paraCampo(e.valor)),ei$1(`aria-label`,`Valor da parcela `+e.parcela),Zo(3),yb(e.status===`confirmado`?`Confirmada`:``)}}function Un(a,t){if(a&1&&(ia(0,`section`,31)(1,`h3`),QC(2,`Parcelas`),vd(),gC(3,Hn,10,8,`div`,32,on),ia(5,`p`,33),QC(6,` Ajustar o valor de uma parcela atualiza o total da compra. `),vd()()),a&2){let e=IC();Zo(3),bC(e.parcelas)}}function Qn(a,t){a&1&&ti$1(0,Un,7,0,`section`,31),a&2&&ni$1(t.parcelas.length>1?0:-1)}function Zn(a,t){a&1&&(ia(0,`p`,18),QC(1),vd()),a&2&&(Zo(),yb(t))}function Wn(a,t){if(a&1){let e=wC();ia(0,`button`,36),rb(`click`,function(){Hp(e);let s=IC();return Up(s.excluir())}),ia(1,`mat-icon`),QC(2,`delete`),vd(),QC(3,` Excluir `),vd()}}var an=/^\d{4}-\d{2}-\d{2}$/;function Yn(a){let t=(a.value??``).trim(),e=a.parent?.get(`estorno`)?.value===!0,n=$a$1(e?t.replace(/^-\s*/,``):t);return n===null||ja(n)===0?{valor:!0}:null}function Jn(){let a=/* @__PURE__ */ new Date,t=e=>String(e).padStart(2,`0`);return`${a.getFullYear()}-${t(a.getMonth()+1)}-${t(a.getDate())}`}var Kn=a=>{let{parcelada:t,valor_total:e,n_parcelas:n,valor_primeira:s}=a.getRawValue(),d=$a$1(e??``),f=$a$1(s??``);return!t||d===null||!n||n<2?null:f===null||ja(f)===0?{primeiraParcela:`Valor inválido.`}:ja(d)-ja(f)<n-1?{primeiraParcela:`Precisa ser menor que o total e sobrar para as demais.`}:null};var ut=class a{compras=m(Gt);familias=m(Je);estornos=m(jt);fonteService=m(c);dialog=m(Ut$1);dialogRef=m(et);dados=m(Gt$1);compraId=this.dados.compraId;estornoId=this.dados.estornoId??null;fontes=Tt([]);compra=Tt(null);fonteDoEstorno=Tt(null);sugerida=Tt(null);salvando=Tt(!1);erro=Tt(null);alterado=Tt(!1);fontesDisponiveis=hS(()=>this.fontes().filter(t=>t.ativa||t.id===(this.compra()?.fonte??this.fonteDoEstorno())));form=m(kr).group({fonte:[null,Ne.required],data:[``,this.estornoId===null?Ne.required:[]],descricao:[``,[Ne.required,Ne.maxLength(200)]],parcelada:[!1],familia:[!1],estorno:[this.estornoId!==null],valor_total:[``,[Ne.required,Yn]],n_parcelas:[1,[Ne.required,Ne.min(1),Ne.max(120)]],valor_primeira:[``],competencia:[``,Ne.required]},{validators:Kn});parcelada=po(this.form.controls.parcelada.valueChanges,{initialValue:!1});familia=po(this.form.controls.familia.valueChanges,{initialValue:!1});estorno=po(this.form.controls.estorno.valueChanges,{initialValue:this.estornoId!==null});membros=Zt([{nome:``,administrador:!0}]);valores=po(this.form.valueChanges.pipe(ae(()=>this.form.getRawValue())),{initialValue:this.form.getRawValue()});demaisParcelas=hS(()=>{let{valor_total:t,n_parcelas:e,valor_primeira:n}=this.valores(),s=$a$1(t??``),d=$a$1(n??``);if(!this.parcelada()||s===null||d===null||!e||e<2)return null;let f=ja(s)-ja(d),c=f>0?wn$1(ba(f),e-1):null;return c?c[0]===c[c.length-1]?{quantidade:c.length,valor:c[0],segunda:null}:{quantidade:c.length-1,valor:c[1],segunda:c[0]}:null});constructor(){this.fonteService.listar().subscribe(z=>this.fontes.set(z)),this.compraId!==null&&this.carregarCompra(this.compraId),this.estornoId!==null&&this.carregarEstorno(this.estornoId);let{fonte:t,data:e,parcelada:n,familia:s,estorno:d,valor_total:f,n_parcelas:c,valor_primeira:T,competencia:Te}=this.form.controls;pD(t.valueChanges,e.valueChanges,d.valueChanges).pipe(st$1(()=>t.value!==null&&this.estornoId===null&&(an.test(e.value)||d.value)),mc(()=>this.fonteService.competenciaSugerida(t.value,an.test(e.value)?e.value:Jn()).pipe(pc(()=>Qr(null)))),ho()).subscribe(z=>{this.sugerida.set(z),z&&!Te.dirty&&Te.setValue(z)}),this.compraId===null&&this.dados.fonteId&&t.setValue(this.dados.fonteId),s.valueChanges.pipe(ho()).subscribe(z=>{z&&(n.setValue(!1),d.setValue(!1))}),d.valueChanges.pipe(ho()).subscribe(z=>{z&&(n.setValue(!1),s.setValue(!1)),e.setValidators(z?[]:Ne.required),e.updateValueAndValidity(),f.updateValueAndValidity()}),n.valueChanges.pipe(ho()).subscribe(z=>{c.setValidators([Ne.required,Ne.min(z?2:1),Ne.max(120)]),c.setValue(z?Math.max(2,c.value):1)}),pD(f.valueChanges,c.valueChanges).pipe(ho()).subscribe(()=>{if(T.dirty||T.disabled)return;let z=$a$1(f.value),pa=z?wn$1(z,c.value):null;T.setValue(pa?Cn$1(pa[0]):``)})}salvar(){let{familia:t,estorno:e}=this.form.controls;if(e.value){this.salvarEstorno();return}if(this.form.invalid||t.value&&this.membros.nomes.invalid||this.salvando()){this.form.markAllAsTouched(),this.membros.nomes.markAllAsTouched();return}this.salvando.set(!0),this.erro.set(null);let n=this.form.getRawValue();if(t.value){this.concluir(this.familias.criar({fonte:n.fonte,nome:n.descricao.trim(),valor:$a$1(n.valor_total),inicio:n.competencia,membros:Wt(this.membros)}));return}let s={fonte:n.fonte,data:n.data,descricao:n.descricao.trim(),valor_total:$a$1(n.valor_total),n_parcelas:n.parcelada?n.n_parcelas:1,competencia_inicial:n.competencia};n.parcelada&&this.form.controls.valor_primeira.dirty&&(s.valor_primeira_parcela=$a$1(n.valor_primeira)),this.concluir(this.compraId===null?this.compras.criar(s):this.compras.atualizar(this.compraId,s))}salvarEstorno(){if(this.form.invalid||this.salvando()){this.form.markAllAsTouched();return}this.salvando.set(!0),this.erro.set(null);let{fonte:t,competencia:e,descricao:n,valor_total:s}=this.form.getRawValue(),d={fonte:t,competencia:e,descricao:n.trim(),valor:`-${$a$1(s.trim().replace(/^-\s*/,``))}`};this.concluir(this.estornoId===null?this.estornos.criar(d):this.estornos.atualizar(this.estornoId,d))}concluir(t){t.subscribe({next:()=>this.dialogRef.close(!0),error:e=>{this.salvando.set(!1),this.erro.set(Ws(e))}})}excluir(){if(this.estornoId!==null){this.confirmarExclusao(`Excluir o estorno "${this.form.controls.descricao.value}"?`,`O crédito sai da fatura.`,this.estornos.excluir(this.estornoId));return}let t=this.compra();t&&this.confirmarExclusao(`Excluir "${t.descricao}"?`,`As ${t.n_parcelas} parcela(s) desta compra tamb\xE9m ser\xE3o exclu\xEDdas.`,this.compras.excluir(t.id))}confirmarExclusao(t,e,n){this.dialog.open(wn$2,{data:{titulo:t,mensagem:e,confirmar:`Excluir`}}).afterClosed().pipe(st$1(Boolean),mc(()=>n)).subscribe({next:()=>this.dialogRef.close(!0),error:s=>this.erro.set(Ws(s))})}ajustarParcela(t,e){let n=$a$1(e);n===null||n===t.valor||this.compras.ajustarParcela(t.id,n).subscribe({next:()=>{this.alterado.set(!0),this.carregarCompra(this.compraId)},error:s=>this.erro.set(Ws(s))})}paraCampo(t){return Cn$1(t)}carregarEstorno(t){this.estornos.obter(t).subscribe({next:e=>{this.fonteDoEstorno.set(e.fonte),this.form.patchValue({fonte:e.fonte,descricao:e.descricao,valor_total:Cn$1(e.valor.replace(/^-/,``)),competencia:e.competencia},{emitEvent:!1}),this.form.updateValueAndValidity(),this.form.markAsPristine()},error:e=>this.erro.set(Ws(e))})}carregarCompra(t){this.compras.obter(t).subscribe({next:e=>{this.compra.set(e);let n=e.parcelas.find(d=>d.parcela===1),s=this.form.controls;s.parcelada.setValue(e.n_parcelas>1),s.n_parcelas.setValidators([Ne.required,Ne.min(e.n_parcelas>1?2:1)]),this.form.patchValue({fonte:e.fonte,data:e.data,descricao:e.descricao,valor_total:Cn$1(e.valor_total),n_parcelas:e.n_parcelas,valor_primeira:n?Cn$1(n.valor):``,competencia:e.competencia_inicial},{emitEvent:!1}),n?.status===`confirmado`&&s.valor_primeira.disable({emitEvent:!1}),this.form.updateValueAndValidity(),this.form.markAsPristine()},error:e=>this.erro.set(Ws(e))})}static ɵfac=function(e){return new(e||a)};static ɵcmp=tt({type:a,selectors:[[`app-form-compra`]],decls:51,vars:25,consts:[[`competenciaDaCompra`,``],[`dataDaCompra`,``],[`valor`,``],[`mat-dialog-title`,``],[3,`ngSubmit`,`formGroup`],[1,`form-compra`],[`formControlName`,`fonte`],[3,`value`],[`matInput`,``,`formControlName`,`descricao`,1,`form-compra__descricao`],[1,`form-compra__linha`],[`matInput`,``,`appMes`,``,`formControlName`,`competencia`,`placeholder`,`mm/aaaa`,3,`matDatepicker`],[`matIconSuffix`,``,3,`for`],[`appMes`,``],[1,`form-compra__opcoes`],[`formControlName`,`parcelada`,1,`form-compra__parcelada`],[`matInput`,``,`formControlName`,`valor_total`,`inputmode`,`decimal`,`placeholder`,`0,00`],[1,`form-compra__quantidade`],[3,`form`,`inicio`],[`role`,`alert`,1,`form-compra__erro`],[1,`form-compra__acoes`],[`mat-button`,``,`type`,`button`,1,`form-compra__excluir`],[1,`form-compra__espaco`],[`mat-button`,``,`type`,`button`,3,`mat-dialog-close`],[`mat-flat-button`,``,`type`,`submit`,3,`disabled`],[`matInput`,``,`appDia`,``,`formControlName`,`data`,`placeholder`,`dd/mm/aaaa`,3,`matDatepicker`],[`appDia`,``],[`formControlName`,`familia`,1,`form-compra__familia`],[`formControlName`,`estorno`,1,`form-compra__estorno`],[`matInput`,``,`type`,`number`,`min`,`2`,`max`,`120`,`formControlName`,`n_parcelas`],[`matInput`,``,`formControlName`,`valor_primeira`,`inputmode`,`decimal`,`placeholder`,`0,00`],[1,`form-compra__erro`],[`aria-label`,`Parcelas`,1,`form-compra__parcelas`],[1,`form-compra__parcela`],[1,`form-compra__dica`],[`inputmode`,`decimal`,1,`form-compra__valor-parcela`,3,`keydown.enter`,`blur`,`value`],[1,`form-compra__status`],[`mat-button`,``,`type`,`button`,1,`form-compra__excluir`,3,`click`]],template:function(e,n){if(e&1&&(ia(0,`h2`,3),QC(1),vd(),ia(2,`form`,4),rb(`ngSubmit`,function(){return n.salvar()}),ia(3,`mat-dialog-content`,5)(4,`mat-form-field`)(5,`mat-label`),QC(6,`Fonte`),vd(),ia(7,`mat-select`,6),Qw(),gC(8,wn,2,2,`mat-option`,7,on),vd(),ti$1(10,kn,2,0,`mat-error`),vd(),ia(11,`mat-form-field`)(12,`mat-label`),QC(13),vd(),ia(14,`input`,8),Qw(),vd(),ti$1(15,Sn,2,0,`mat-hint`),ti$1(16,Mn,2,1,`mat-error`),vd(),ia(17,`div`,9),ti$1(18,In,9,4,`mat-form-field`),ia(19,`mat-form-field`)(20,`mat-label`),QC(21),vd(),ia(22,`input`,10),Qw(),vd(),Jg(23,`mat-datepicker-toggle`,11)(24,`mat-datepicker`,12,0),ti$1(26,Fn,1,1),ti$1(27,Pn,2,0,`mat-error`)(28,An,2,0,`mat-error`),vd()(),ia(29,`div`,13),ti$1(30,Tn,4,0),ti$1(31,On,2,0,`mat-slide-toggle`,14),vd(),ia(32,`div`,9)(33,`mat-form-field`)(34,`mat-label`),QC(35),vd(),ia(36,`input`,15),Qw(),vd(),ti$1(37,Vn,2,0,`mat-hint`),ti$1(38,zn,2,0,`mat-error`),vd(),ti$1(39,Bn,5,1,`mat-form-field`,16),vd(),ti$1(40,qn,1,2,`app-membros-da-familia`,17),ti$1(41,jn,7,2),ti$1(42,Qn,1,1),ti$1(43,Zn,2,1,`p`,18),vd(),ia(44,`mat-dialog-actions`,19),ti$1(45,Wn,4,0,`button`,20),Jg(46,`span`,21),ia(47,`button`,22),QC(48,`Cancelar`),vd(),ia(49,`button`,23),QC(50,`Salvar`),vd()()()),e&2){let s,d,f,c=MC(25);Zo(),wd(` `,n.estornoId!==null?`Editar estorno`:n.compraId!==null?`Editar compra`:n.familia()?`Nova família`:n.estorno()?`Novo estorno`:`Nova compra`,`
`),Zo(),Xg(`formGroup`,n.form),Zo(5),Jw(),Zo(),bC(n.fontesDisponiveis()),Zo(2),ni$1(n.form.controls.fonte.hasError(`required`)?10:-1),Zo(3),yb(n.familia()?`Identificação da família`:`Descrição`),Zo(),Jw(),Zo(),ni$1(n.familia()?15:-1),Zo(),ni$1(n.form.controls.descricao.hasError(`required`)?16:-1),Zo(2),ni$1(n.estorno()?-1:18),Zo(3),yb(n.familia()?`Competência do 1º mês`:n.parcelada()?`Competência da 1ª parcela`:`Competência`),Zo(),Xg(`matDatepicker`,c),Jw(),Zo(),Xg(`for`,c),Zo(3),ni$1((s=n.sugerida())?26:-1,s),Zo(),ni$1(n.form.controls.competencia.hasError(`matDatepickerParse`)?27:n.form.controls.competencia.hasError(`required`)?28:-1),Zo(3),ni$1(n.compraId===null&&n.estornoId===null?30:-1),Zo(),ni$1(!n.familia()&&!n.estorno()?31:-1),Zo(4),yb(n.familia()?`Mensalidade (R$)`:n.estorno()?`Valor estornado (R$)`:n.parcelada()?`Valor total (R$)`:`Valor (R$)`),Zo(),Jw(),Zo(),ni$1(n.estorno()?37:-1),Zo(),ni$1(n.form.controls.valor_total.invalid?38:-1),Zo(),ni$1(n.parcelada()?39:-1),Zo(),ni$1(n.familia()?40:-1),Zo(),ni$1(n.parcelada()?41:-1),Zo(),ni$1((d=n.compra())?42:-1,d),Zo(),ni$1((f=n.erro())?43:-1,f),Zo(2),ni$1(n.compra()||n.estornoId!==null?45:-1),Zo(2),Xg(`mat-dialog-close`,n.alterado()),Zo(2),Xg(`disabled`,n.salvando())}},dependencies:[un$1,Oa,Fa,mn$1,Ya,Ba,Pr,Tr,hn$1,Yi$1,Ir,Rr,Hi$1,ji$1,Et,Ji$1,Ke,tG,eG,gn$2,dn$1,pn$1,un$2,mn$2,Ot,Qn$1,At,Vt,nr$1,rr$1,Mt,wt,Ga,Ha,As,Ps,St,Ja,la,CT,ga],styles:[`.form-compra[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:8px;min-width:min(480px,80vw)}.form-compra__linha[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:12px}.form-compra__linha[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%]{flex:1 1 180px}.form-compra__quantidade[_ngcontent-%COMP%]{flex:0 1 120px!important}.form-compra__opcoes[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:24px;margin:4px 0 12px}.form-compra__parcelas[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-small);margin:8px 0}.form-compra__parcela[_ngcontent-%COMP%]{display:grid;grid-template-columns:3.5rem 1fr 7rem 6rem;align-items:center;gap:8px;padding:2px 0}.form-compra__valor-parcela[_ngcontent-%COMP%]{font:inherit;text-align:right;padding:4px 6px;border:1px solid var(--%NS%mat-sys-outline-variant);border-radius:4px;background:transparent;color:inherit}.form-compra__status[_ngcontent-%COMP%], .form-compra__dica[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-small);color:var(--%NS%mat-sys-on-surface-variant)}.form-compra__erro[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-error)}.form-compra__acoes[_ngcontent-%COMP%]{display:flex}.form-compra__espaco[_ngcontent-%COMP%]{flex:1}.form-compra__excluir[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-error)}`]})};var ei=(a,t)=>t.id;function ti(a,t){if(a&1&&(ia(0,`p`,10),QC(1),lS(2,`competencia`),vd()),a&2){let e=IC();Zo(),wd(` Encerrada: a última mensalidade foi em `,dS(2,1,e.ate),`. `)}}function ai(a,t){a&1&&(ia(0,`p`,11),QC(1,` As mudanças valem a partir do mês escolhido. Os meses anteriores continuam como estão. `),vd())}function ni(a,t){if(a&1&&(ia(0,`mat-hint`,15),QC(1),lS(2,`competencia`),vd()),a&2){let e=IC();Zo(),wd(`Os meses antes de `,dS(2,1,e.primeira_editavel),` já estão fechados.`)}}function ii(a,t){a&1&&(ia(0,`mat-hint`),QC(1,`Nele paga o 1º da lista.`),vd())}function ri(a,t){if(a&1&&(ia(0,`mat-error`),QC(1),lS(2,`competencia`),vd()),a&2){let e=IC();Zo(),wd(`Os meses antes de `,dS(2,1,e.primeira_editavel),` já estão fechados.`)}}function oi(a,t){a&1&&(ia(0,`mat-error`),QC(1,`Informe o mês.`),vd())}function li(a,t){if(a&1&&(ia(0,`mat-option`,17),QC(1),vd()),a&2){let e=t.$implicit;Xg(`value`,e.id),Zo(),yb(e.nome)}}function si(a,t){a&1&&(ia(0,`mat-error`),QC(1,`Informe a família.`),vd())}function di(a,t){a&1&&(ia(0,`mat-error`),QC(1,`Valor inválido (ex.: 66,90).`),vd())}function ci(a,t){if(a&1&&Jg(0,`app-membros-da-familia`,21),a&2){let e=IC(2);Xg(`form`,e.membros)(`inicio`,e.form.controls.a_partir_de.value)}}function mi(a,t){if(a&1&&QC(0),a&2){let e=t.$implicit,n=t.$index,s=t.$count;vb(` `,e.nome,``,n===s-1?``:` - `,` `)}}function pi(a,t){if(a&1&&(ia(0,`p`),QC(1),gC(2,mi,1,2,null,null,mC),vd()),a&2){let e=IC();Zo(),wd(` `,e.membros.length,` membro(s): `),Zo(),bC(e.membros)}}function ui(a,t){if(a&1&&(ti$1(0,ti,3,3,`p`,10)(1,ai,2,0,`p`,11),ia(2,`mat-form-field`)(3,`mat-label`),QC(4,`A partir de`),vd(),ia(5,`input`,12),Qw(),vd(),Jg(6,`mat-datepicker-toggle`,13)(7,`mat-datepicker`,14,0),ti$1(9,ni,3,3,`mat-hint`,15)(10,ii,2,0,`mat-hint`),ti$1(11,ri,3,3,`mat-error`)(12,oi,2,0,`mat-error`),vd(),ia(13,`mat-form-field`)(14,`mat-label`),QC(15,`Fonte`),vd(),ia(16,`mat-select`,16),Qw(),gC(17,li,2,2,`mat-option`,17,ei),vd()(),ia(19,`div`,18)(20,`mat-form-field`)(21,`mat-label`),QC(22,`Identificação da família`),vd(),ia(23,`input`,19),Qw(),vd(),ti$1(24,si,2,0,`mat-error`),vd(),ia(25,`mat-form-field`)(26,`mat-label`),QC(27,`Mensalidade (R$)`),vd(),ia(28,`input`,20),Qw(),vd(),ti$1(29,di,2,0,`mat-error`),vd()(),ti$1(30,ci,1,2,`app-membros-da-familia`,21)(31,pi,4,1,`p`)),a&2){let e=t,n=MC(8),s=IC();ni$1(e.ate?0:1),Zo(5),Xg(`matDatepicker`,n)(`min`,e.primeira_editavel),Jw(),Zo(),Xg(`for`,n),Zo(3),ni$1(s.antesDoPermitido()?9:10),Zo(2),ni$1(s.form.controls.a_partir_de.hasError(`matDatepickerMin`)?11:s.form.controls.a_partir_de.invalid?12:-1),Zo(5),Jw(),Zo(),bC(s.fontesDisponiveis()),Zo(6),Jw(),Zo(),ni$1(s.form.controls.nome.hasError(`required`)?24:-1),Zo(4),Jw(),Zo(),ni$1(s.form.controls.valor.invalid?29:-1),Zo(),ni$1(e.ate?31:30)}}function _i(a,t){a&1&&(ia(0,`p`,4),QC(1),vd()),a&2&&(Zo(),yb(t))}function bi(a,t){if(a&1){let e=wC();ia(0,`button`,22),rb(`click`,function(){Hp(e);let s=IC();return Up(s.encerrar())}),ia(1,`mat-icon`),QC(2,`event_busy`),vd(),QC(3,` Encerrar `),vd()}if(a&2){let e=IC();Xg(`disabled`,e.salvando())}}function fi(a,t){if(a&1&&(ia(0,`button`,9),QC(1,`Salvar`),vd()),a&2){let e=IC();Xg(`disabled`,e.salvando())}}function gi(a){let t=$a$1(a.value??``);return t===null||ja(t)===0?{valor:!0}:null}var Jt=class a{familias=m(Je);dialog=m(Ut$1);dialogRef=m(et);familiaId=m(Gt$1).familiaId;familia=Tt(null);fontes=Tt([]);salvando=Tt(!1);erro=Tt(null);fontesDisponiveis=hS(()=>this.fontes().filter(t=>t.ativa||t.id===this.familia()?.fonte));form=m(kr).group({a_partir_de:[``,[Ne.required,ar$1]],fonte:[null,Ne.required],nome:[``,[Ne.required,Ne.maxLength(80)]],valor:[``,[Ne.required,gi]]});membros=Zt([]);constructor(){m(c).listar().subscribe(t=>this.fontes.set(t)),this.familias.obter(this.familiaId).subscribe({next:t=>this.carregar(t),error:t=>this.erro.set(Ws(t))}),this.form.controls.a_partir_de.valueChanges.pipe(ho()).subscribe(()=>{!this.membros.nomes.dirty&&this.familia()&&this.preencherMembros(this.familia())})}antesDoPermitido(){let t=this.familia(),e=this.form.controls.a_partir_de.value;return t&&ar$1(this.form.controls.a_partir_de)===null?e<t.primeira_editavel:!1}salvar(){let t=this.familia();if(!t||t.ate||this.salvando())return;if(this.form.invalid||this.membros.nomes.invalid||this.antesDoPermitido()){this.form.markAllAsTouched(),this.membros.nomes.markAllAsTouched();return}let e=this.form.getRawValue();this.executar(this.familias.alterar(t.id,{a_partir_de:e.a_partir_de,fonte:e.fonte,nome:e.nome.trim(),valor:$a$1(e.valor),membros:Wt(this.membros)}))}encerrar(){let t=this.familia(),e=this.form.controls.a_partir_de;if(!t||e.invalid||this.antesDoPermitido()){e.markAsTouched();return}this.dialog.open(wn$2,{data:{titulo:`Encerrar "${t.nome}"?`,mensagem:`Sem mensalidade nem rendimento a partir de ${D(e.value)}. Os meses anteriores continuam como est\xE3o.`,confirmar:`Encerrar`}}).afterClosed().pipe(st$1(Boolean)).subscribe(()=>this.executar(this.familias.encerrar(t.id,e.value)))}executar(t){this.salvando.set(!0),this.erro.set(null),t.subscribe({next:()=>this.dialogRef.close(!0),error:e=>{this.salvando.set(!1),this.erro.set(Ws(e))}})}carregar(t){this.familia.set(t),this.form.setValue({a_partir_de:t.primeira_editavel,fonte:t.fonte,nome:t.nome,valor:Cn$1(t.valor)},{emitEvent:!1}),this.preencherMembros(t),t.ate&&(this.form.disable(),this.membros.nomes.disable(),this.membros.administrador.disable())}preencherMembros(t){let e=this.form.controls.a_partir_de.value,n=ar$1(this.form.controls.a_partir_de)===null?tn(t.membros,t.inicio,e):t.membros;this.membros.nomes.clear({emitEvent:!1}),n.forEach(d=>this.membros.nomes.push(st(d.nome)));let s=n.findIndex(d=>d.administrador);this.membros.administrador.setValue(s===-1?null:s),this.membros.nomes.markAsPristine()}static ɵfac=function(e){return new(e||a)};static ɵcmp=tt({type:a,selectors:[[`app-form-familia`]],decls:12,vars:7,consts:[[`inicioDaMudanca`,``],[`mat-dialog-title`,``],[3,`ngSubmit`,`formGroup`],[1,`form-familia`],[`role`,`alert`,1,`form-familia__erro`],[1,`form-familia__acoes`],[`mat-button`,``,`type`,`button`,1,`form-familia__encerrar`,3,`disabled`],[1,`form-familia__espaco`],[`mat-button`,``,`type`,`button`,`mat-dialog-close`,``],[`mat-flat-button`,``,`type`,`submit`,3,`disabled`],[`role`,`status`,1,`form-familia__encerrada`],[1,`form-familia__explicacao`],[`matInput`,``,`appMes`,``,`formControlName`,`a_partir_de`,`placeholder`,`mm/aaaa`,3,`matDatepicker`,`min`],[`matIconSuffix`,``,3,`for`],[`appMes`,``],[1,`form-familia__aviso`],[`formControlName`,`fonte`],[3,`value`],[1,`form-familia__linha`],[`matInput`,``,`formControlName`,`nome`],[`matInput`,``,`formControlName`,`valor`,`inputmode`,`decimal`,`placeholder`,`0,00`],[3,`form`,`inicio`],[`mat-button`,``,`type`,`button`,1,`form-familia__encerrar`,3,`click`,`disabled`]],template:function(e,n){if(e&1&&(ia(0,`h2`,1),QC(1),vd(),ia(2,`form`,2),rb(`ngSubmit`,function(){return n.salvar()}),ia(3,`mat-dialog-content`,3),ti$1(4,ui,32,9),ti$1(5,_i,2,1,`p`,4),vd(),ia(6,`mat-dialog-actions`,5),ti$1(7,bi,4,1,`button`,6),Jg(8,`span`,7),ia(9,`button`,8),QC(10),vd(),ti$1(11,fi,2,1,`button`,9),vd()()),e&2){let s,d;Zo(),yb(n.familia()?.nome??`Família`),Zo(),Xg(`formGroup`,n.form),Zo(2),ni$1((s=n.familia())?4:-1,s),Zo(),ni$1((d=n.erro())?5:-1,d),Zo(2),ni$1(n.familia()&&!n.familia().ate?7:-1),Zo(3),wd(` `,n.familia()?.ate?`Fechar`:`Cancelar`,` `),Zo(),ni$1(n.familia()&&!n.familia().ate?11:-1)}},dependencies:[un$1,Oa,Fa,mn$1,Ba,Ke,Pr,Tr,hn$1,Ir,Rr,Et,Ji$1,tG,eG,gn$2,dn$1,pn$1,un$2,mn$2,Ot,Qn$1,At,Vt,nr$1,rr$1,Mt,wt,Ga,Ha,As,Ps,St,ga],styles:[`.form-familia[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:8px;min-width:min(480px,80vw)}.form-familia__linha[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:12px}.form-familia__linha[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%]{flex:1 1 180px}.form-familia__explicacao[_ngcontent-%COMP%], .form-familia__encerrada[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-body-medium);color:var(--%NS%mat-sys-on-surface-variant);margin:0 0 8px}.form-familia__aviso[_ngcontent-%COMP%], .form-familia__erro[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-error)}.form-familia__acoes[_ngcontent-%COMP%]{display:flex}.form-familia__espaco[_ngcontent-%COMP%]{flex:1}.form-familia__encerrar[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-error)}`]})};var hi=new b(`MAT_PROGRESS_BAR_DEFAULT_OPTIONS`);var sn=(()=>{class a{_elementRef=m(fe);_ngZone=m(L);_changeDetectorRef=m($b);_renderer=m(Wn$1);_cleanupTransitionEnd;constructor(){let e=Hx(),n=m(hi,{optional:!0});this._isNoopAnimation=e===`di-disabled`,e===`reduced-motion`&&this._elementRef.nativeElement.classList.add(`mat-progress-bar-reduced-motion`),n&&(n.color&&(this.color=this._defaultColor=n.color),this.mode=n.mode||this.mode)}_isNoopAnimation;get color(){return this._color||this._defaultColor}set color(e){this._color=e}_color;_defaultColor=`primary`;get value(){return this._value}set value(e){this._value=ln(e||0),this._changeDetectorRef.markForCheck()}_value=0;get bufferValue(){return this._bufferValue||0}set bufferValue(e){this._bufferValue=ln(e||0),this._changeDetectorRef.markForCheck()}_bufferValue=0;animationEnd=new xe;get mode(){return this._mode}set mode(e){this._mode=e,this._changeDetectorRef.markForCheck()}_mode=`determinate`;ngAfterViewInit(){this._ngZone.runOutsideAngular(()=>{this._cleanupTransitionEnd=this._renderer.listen(this._elementRef.nativeElement,`transitionend`,this._transitionendHandler)})}ngOnDestroy(){this._cleanupTransitionEnd?.()}_getPrimaryBarTransform(){return`scaleX(${this._isIndeterminate()?1:this.value/100})`}_getBufferBarFlexBasis(){return`${this.mode===`buffer`?this.bufferValue:100}%`}_isIndeterminate(){return this.mode===`indeterminate`||this.mode===`query`}_transitionendHandler=e=>{this.animationEnd.observers.length===0||!e.target||!e.target.classList.contains(`mdc-linear-progress__primary-bar`)||(this.mode===`determinate`||this.mode===`buffer`)&&this._ngZone.run(()=>this.animationEnd.next({value:this.value}))};static ɵfac=function(n){return new(n||a)};static ɵcmp=(function(){function e(n,s){n&1&&cn$1(0,`div`,2)}return tt({type:a,selectors:[[`mat-progress-bar`]],hostAttrs:[`role`,`progressbar`,`aria-valuemin`,`0`,`aria-valuemax`,`100`,`tabindex`,`-1`,1,`mat-mdc-progress-bar`,`mdc-linear-progress`],hostVars:10,hostBindings:function(s,d){s&2&&(ei$1(`aria-valuenow`,d._isIndeterminate()?null:d.value)(`mode`,d.mode),_d(`mat-`+d.color),ln$1(`_mat-animation-noopable`,d._isNoopAnimation)(`mdc-linear-progress--animation-ready`,!d._isNoopAnimation)(`mdc-linear-progress--indeterminate`,d._isIndeterminate()))},inputs:{color:`color`,value:[2,`value`,`value`,Ad],bufferValue:[2,`bufferValue`,`bufferValue`,Ad],mode:`mode`},outputs:{animationEnd:`animationEnd`},exportAs:[`matProgressBar`],decls:7,vars:5,consts:[[`aria-hidden`,`true`,1,`mdc-linear-progress__buffer`],[1,`mdc-linear-progress__buffer-bar`],[1,`mdc-linear-progress__buffer-dots`],[`aria-hidden`,`true`,1,`mdc-linear-progress__bar`,`mdc-linear-progress__primary-bar`],[1,`mdc-linear-progress__bar-inner`],[`aria-hidden`,`true`,1,`mdc-linear-progress__bar`,`mdc-linear-progress__secondary-bar`]],template:function(s,d){s&1&&(sn$1(0,`div`,0),cn$1(1,`div`,1),ti$1(2,e,1,0,`div`,2),an$1(),sn$1(3,`div`,3),cn$1(4,`span`,4),an$1(),sn$1(5,`div`,5),cn$1(6,`span`,4),an$1()),s&2&&(Zo(),fb(`flex-basis`,d._getBufferBarFlexBasis()),Zo(),ni$1(d.mode===`buffer`?2:-1),Zo(),fb(`transform`,d._getPrimaryBarTransform()))},styles:[`.mat-mdc-progress-bar {
  --%NS%mat-progress-bar-animation-multiplier: 1;
  display: block;
  text-align: start;
}
.mat-mdc-progress-bar[mode=query] {
  transform: scaleX(-1);
}
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__buffer-dots,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__primary-bar,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__secondary-bar,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__bar-inner.mdc-linear-progress__bar-inner {
  animation: none;
}
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__primary-bar,
.mat-mdc-progress-bar._mat-animation-noopable .mdc-linear-progress__buffer-bar {
  transition: transform 1ms;
}

.mat-progress-bar-reduced-motion {
  --%NS%mat-progress-bar-animation-multiplier: 2;
}

.mdc-linear-progress {
  position: relative;
  width: 100%;
  transform: translateZ(0);
  outline: 1px solid transparent;
  overflow-x: hidden;
  transition: opacity 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  height: max(var(--%NS%mat-progress-bar-track-height, 4px), var(--%NS%mat-progress-bar-active-indicator-height, 4px));
}
@media (forced-colors: active) {
  .mdc-linear-progress {
    outline-color: CanvasText;
  }
}

.mdc-linear-progress__bar {
  position: absolute;
  top: 0;
  bottom: 0;
  margin: auto 0;
  width: 100%;
  animation: none;
  transform-origin: top left;
  transition: transform 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  height: var(--%NS%mat-progress-bar-active-indicator-height, 4px);
}
.mdc-linear-progress--indeterminate .mdc-linear-progress__bar {
  transition: none;
}
[dir=rtl] .mdc-linear-progress__bar {
  right: 0;
  transform-origin: center right;
}

.mdc-linear-progress__bar-inner {
  display: inline-block;
  position: absolute;
  width: 100%;
  animation: none;
  border-top-style: solid;
  border-color: var(--%NS%mat-progress-bar-active-indicator-color, var(--%NS%mat-sys-primary));
  border-top-width: var(--%NS%mat-progress-bar-active-indicator-height, 4px);
}

.mdc-linear-progress__buffer {
  display: flex;
  position: absolute;
  top: 0;
  bottom: 0;
  margin: auto 0;
  width: 100%;
  overflow: hidden;
  height: var(--%NS%mat-progress-bar-track-height, 4px);
  border-radius: var(--%NS%mat-progress-bar-track-shape, var(--%NS%mat-sys-corner-none));
}

.mdc-linear-progress__buffer-dots {
  background-image: radial-gradient(circle, var(--%NS%mat-progress-bar-track-color, var(--%NS%mat-sys-surface-variant)) calc(var(--%NS%mat-progress-bar-track-height, 4px) / 2), transparent 0);
  background-repeat: repeat-x;
  background-size: calc(calc(var(--%NS%mat-progress-bar-track-height, 4px) / 2) * 5);
  background-position: left;
  flex: auto;
  transform: rotate(180deg);
  animation: mdc-linear-progress-buffering calc(250ms * var(--%NS%mat-progress-bar-animation-multiplier)) infinite linear;
}
@media (forced-colors: active) {
  .mdc-linear-progress__buffer-dots {
    background-color: ButtonBorder;
  }
}
[dir=rtl] .mdc-linear-progress__buffer-dots {
  animation: mdc-linear-progress-buffering-reverse calc(250ms * var(--%NS%mat-progress-bar-animation-multiplier)) infinite linear;
  transform: rotate(0);
}

.mdc-linear-progress__buffer-bar {
  flex: 0 1 100%;
  transition: flex-basis 250ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  background-color: var(--%NS%mat-progress-bar-track-color, var(--%NS%mat-sys-surface-variant));
}

.mdc-linear-progress__primary-bar {
  transform: scaleX(0);
}
.mdc-linear-progress--indeterminate .mdc-linear-progress__primary-bar {
  left: -145.166611%;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar {
  animation: mdc-linear-progress-primary-indeterminate-translate calc(2s * var(--%NS%mat-progress-bar-animation-multiplier)) infinite linear;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar > .mdc-linear-progress__bar-inner {
  animation: mdc-linear-progress-primary-indeterminate-scale calc(2s * var(--%NS%mat-progress-bar-animation-multiplier)) infinite linear;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--animation-ready .mdc-linear-progress__primary-bar {
  animation-name: mdc-linear-progress-primary-indeterminate-translate-reverse;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--indeterminate .mdc-linear-progress__primary-bar {
  right: -145.166611%;
  left: auto;
}

.mdc-linear-progress__secondary-bar {
  display: none;
}
.mdc-linear-progress--indeterminate .mdc-linear-progress__secondary-bar {
  left: -54.888891%;
  display: block;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar {
  animation: mdc-linear-progress-secondary-indeterminate-translate calc(2s * var(--%NS%mat-progress-bar-animation-multiplier)) infinite linear;
}
.mdc-linear-progress--indeterminate.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar > .mdc-linear-progress__bar-inner {
  animation: mdc-linear-progress-secondary-indeterminate-scale calc(2s * var(--%NS%mat-progress-bar-animation-multiplier)) infinite linear;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--animation-ready .mdc-linear-progress__secondary-bar {
  animation-name: mdc-linear-progress-secondary-indeterminate-translate-reverse;
}
[dir=rtl] .mdc-linear-progress.mdc-linear-progress--indeterminate .mdc-linear-progress__secondary-bar {
  right: -54.888891%;
  left: auto;
}

@keyframes mdc-linear-progress-buffering {
  from {
    transform: rotate(180deg) translateX(calc(var(--%NS%mat-progress-bar-track-height, 4px) * -2.5));
  }
}
@keyframes mdc-linear-progress-primary-indeterminate-translate {
  0% {
    transform: translateX(0);
  }
  20% {
    animation-timing-function: cubic-bezier(0.5, 0, 0.701732, 0.495819);
    transform: translateX(0);
  }
  59.15% {
    animation-timing-function: cubic-bezier(0.302435, 0.381352, 0.55, 0.956352);
    transform: translateX(83.67142%);
  }
  100% {
    transform: translateX(200.611057%);
  }
}
@keyframes mdc-linear-progress-primary-indeterminate-scale {
  0% {
    transform: scaleX(0.08);
  }
  36.65% {
    animation-timing-function: cubic-bezier(0.334731, 0.12482, 0.785844, 1);
    transform: scaleX(0.08);
  }
  69.15% {
    animation-timing-function: cubic-bezier(0.06, 0.11, 0.6, 1);
    transform: scaleX(0.661479);
  }
  100% {
    transform: scaleX(0.08);
  }
}
@keyframes mdc-linear-progress-secondary-indeterminate-translate {
  0% {
    animation-timing-function: cubic-bezier(0.15, 0, 0.515058, 0.409685);
    transform: translateX(0);
  }
  25% {
    animation-timing-function: cubic-bezier(0.31033, 0.284058, 0.8, 0.733712);
    transform: translateX(37.651913%);
  }
  48.35% {
    animation-timing-function: cubic-bezier(0.4, 0.627035, 0.6, 0.902026);
    transform: translateX(84.386165%);
  }
  100% {
    transform: translateX(160.277782%);
  }
}
@keyframes mdc-linear-progress-secondary-indeterminate-scale {
  0% {
    animation-timing-function: cubic-bezier(0.205028, 0.057051, 0.57661, 0.453971);
    transform: scaleX(0.08);
  }
  19.15% {
    animation-timing-function: cubic-bezier(0.152313, 0.196432, 0.648374, 1.004315);
    transform: scaleX(0.457104);
  }
  44.15% {
    animation-timing-function: cubic-bezier(0.257759, -0.003163, 0.211762, 1.38179);
    transform: scaleX(0.72796);
  }
  100% {
    transform: scaleX(0.08);
  }
}
@keyframes mdc-linear-progress-primary-indeterminate-translate-reverse {
  0% {
    transform: translateX(0);
  }
  20% {
    animation-timing-function: cubic-bezier(0.5, 0, 0.701732, 0.495819);
    transform: translateX(0);
  }
  59.15% {
    animation-timing-function: cubic-bezier(0.302435, 0.381352, 0.55, 0.956352);
    transform: translateX(-83.67142%);
  }
  100% {
    transform: translateX(-200.611057%);
  }
}
@keyframes mdc-linear-progress-secondary-indeterminate-translate-reverse {
  0% {
    animation-timing-function: cubic-bezier(0.15, 0, 0.515058, 0.409685);
    transform: translateX(0);
  }
  25% {
    animation-timing-function: cubic-bezier(0.31033, 0.284058, 0.8, 0.733712);
    transform: translateX(-37.651913%);
  }
  48.35% {
    animation-timing-function: cubic-bezier(0.4, 0.627035, 0.6, 0.902026);
    transform: translateX(-84.386165%);
  }
  100% {
    transform: translateX(-160.277782%);
  }
}
@keyframes mdc-linear-progress-buffering-reverse {
  from {
    transform: translateX(-10px);
  }
}
`],encapsulation:2})})()}return a})();function ln(a,t=0,e=100){return Math.max(t,Math.min(e,a))}var dn=(()=>{class a{static ɵfac=function(n){return new(n||a)};static ɵmod=Ce({type:a});static ɵinj=ye({imports:[ec]})}return a})();var cn={nova:`Nova`,existente:`Já lançada`,suspeita:`Confira`,ignorada:`Ignorada`};var mn={vincular:`É a mesma`,inserir:`Criar`,ignorar:`Ignorar`};var pn=`/api/importacoes`;var Kt=class a{http=m(zy);previa(t,e,n){let s=this.envio(t,e);return n&&s.append(`competencia`,n),this.http.post(`${pn}/previa/`,s)}importar(t,e,n,s){let d=this.envio(t,e);return d.append(`competencia`,n),d.append(`decisoes`,JSON.stringify(s)),this.http.post(`${pn}/`,d)}envio(t,e){let n=new FormData;return n.append(`fonte`,String(t)),n.append(`arquivo`,e,e.name),n}static ɵfac=function(e){return new(e||a)};static ɵprov=O({token:a,factory:a.ɵfac,providedIn:`root`})};var yi=(a,t)=>t.indice;var un=(a,t)=>t.id;function Ci(a,t){a&1&&Jg(0,`mat-progress-bar`,4)}function xi(a,t){if(a&1&&(QC(0),lS(1,`date`),lS(2,`date`)),a&2){let e=IC();vb(` fechada em `,fS(1,2,e.emitida_em,`dd/MM/yyyy`),` · vence em `,fS(2,5,e.vencimento,`dd/MM/yyyy`),` · `)}}function wi(a,t){if(a&1&&(QC(0),lS(1,`date`)),a&2){let e=IC();wd(` emitida em `,fS(1,1,e.emitida_em,`dd/MM/yyyy`),` · `)}}function ki(a,t){if(a&1&&(QC(0),lS(1,`currency`)),a&2){let e=IC();wd(` · fatura `,dS(1,1,e.total_da_fatura),` `)}}function Si(a,t){if(a&1&&(ia(0,`li`),QC(1),lS(2,`lowercase`),vd()),a&2){let e=t.$implicit,n=IC(2);_d(`importar__selo importar__selo--`+e),Zo(),vb(` `,n.contagem().porClasse[e],` `,dS(2,4,n.classificacoes[e]),` `)}}function Mi(a,t){if(a&1&&(ia(0,`small`,27),QC(1),lS(2,`currency`),lS(3,`competencia`),vd()),a&2){let e=t;Zo(),Eb(` ↳ `,e.descricao,` `,e.parcela,` · `,dS(2,4,e.valor),` · `,dS(3,6,e.competencia),` `)}}function Ei(a,t){if(a&1&&(ia(0,`small`,28),QC(1),vd()),a&2){let e=IC().$implicit;Zo(),yb(e.motivo)}}function Ni(a,t){if(a&1&&(ia(0,`mat-option`,35),QC(1),vd()),a&2){let e=t.$implicit,n=IC(4);Xg(`value`,e),Zo(),yb(n.rotulosDeDecisao[e])}}function Ii(a,t){if(a&1){let e=wC();ia(0,`mat-select`,34),rb(`selectionChange`,function(s){Hp(e);let d=IC().$implicit,f=IC(2);return Up(f.decidir(d,s.value))}),gC(1,Ni,2,2,`mat-option`,35,hC),vd()}if(a&2){let e=IC().$implicit,n=IC(2);Xg(`value`,n.decisaoDe(e)),ei$1(`aria-label`,`O que fazer com `+e.descricao),Zo(),bC(e.decisoes)}}function Di(a,t){if(a&1&&(ia(0,`div`,24)(1,`span`,25),QC(2),lS(3,`date`),vd(),ia(4,`span`,26)(5,`span`),QC(6),vd(),ti$1(7,Mi,4,8,`small`,27),ti$1(8,Ei,2,1,`small`,28),vd(),ia(9,`span`,29),QC(10),vd(),ia(11,`span`,30),QC(12),lS(13,`currency`),vd(),ia(14,`span`,31)(15,`span`),QC(16),vd()(),ia(17,`span`,32),ti$1(18,Ii,3,2,`mat-select`,33),vd()()),a&2){let e,n=t.$implicit,s=IC(2);ln$1(`importar__linha--ignorada`,s.decisaoDe(n)===`ignorar`),Zo(2),yb(fS(3,12,n.data,`dd/MM`)),Zo(4),yb(n.descricao),Zo(),ni$1((e=n.vinculo)?7:-1,e),Zo(),ni$1(n.motivo&&n.classificacao!==`ignorada`?8:-1),Zo(2),yb(n.parcela),Zo(2),yb(dS(13,15,n.valor)),Zo(3),_d(`importar__selo importar__selo--`+n.classificacao),Zo(),wd(` `,s.classificacoes[n.classificacao],` `),Zo(2),ni$1(n.decisoes.length>1?18:-1)}}function Fi(a,t){a&1&&(ia(0,`p`,22),QC(1,`Nenhum lançamento na fatura.`),vd())}function Pi(a,t){if(a&1&&(ia(0,`li`),QC(1),lS(2,`currency`),vd()),a&2){let e=t.$implicit;Zo(),Db(``,e.descricao,` `,e.parcela,` · `,dS(2,3,e.valor))}}function Ai(a,t){if(a&1&&(ia(0,`section`,23)(1,`h3`),QC(2),lS(3,`competencia`),vd(),ia(4,`p`),QC(5,`Nada é apagado. Confira se foram antecipados ou cobrados em outro cartão.`),vd(),ia(6,`ul`),gC(7,Pi,3,5,`li`,null,un),vd()()),a&2){let e=IC();Zo(2),wd(`Previstos em `,dS(3,1,e.competencia),` que não vieram na fatura`),Zo(5),bC(e.faltas)}}function Ti(a,t){if(a&1){let e=wC();ia(0,`p`,11),QC(1),ti$1(2,xi,3,8)(3,wi,2,4),QC(4),vd(),ia(5,`div`,12)(6,`mat-form-field`,13)(7,`mat-label`),QC(8,`Competência`),vd(),ia(9,`input`,14),Qw(),rb(`dateChange`,function(){Hp(e);let s=IC();return Up(s.trocarCompetencia())}),vd(),Jg(10,`mat-datepicker-toggle`,15)(11,`mat-datepicker`,16,0),ia(13,`mat-hint`),QC(14),lS(15,`competencia`),vd()(),ia(16,`div`,17)(17,`mat-icon`),QC(18),vd(),ia(19,`span`),QC(20),lS(21,`currency`),ti$1(22,ki,2,3),vd()()(),ia(23,`ul`,18),gC(24,Si,3,6,`li`,19,hC),vd(),ia(26,`div`,20),gC(27,Di,19,17,`div`,21,yi,!1,Fi,2,0,`p`,22),vd(),ti$1(30,Ai,9,3,`section`,23)}if(a&2){let e=t,n=MC(12),s=IC();Zo(),wd(` `,e.banco,` · `),Zo(),ni$1(e.vencimento?2:3),Zo(2),wd(` `,s.nomeDaFonte(),` `),Zo(5),Xg(`matDatepicker`,n)(`formControl`,s.competencia)(`readonly`,s.carregando()),Jw(),Zo(),Xg(`for`,n),Zo(4),wd(`Sugerida: `,dS(15,15,e.competencia_sugerida)),Zo(2),ln$1(`importar__total--diverge`,!s.totalConfere()),Zo(2),yb(s.totalConfere()?`check_circle`:`warning`),Zo(2),wd(` Lido `,dS(21,17,e.total_lido),` `),Zo(2),ni$1(e.total_da_fatura?22:-1),Zo(2),bC(s.ordemDasClasses),Zo(3),bC(e.linhas),Zo(3),ni$1(e.faltas.length?30:-1)}}function Oi(a,t){if(a&1&&(ia(0,`mat-option`,35),QC(1),vd()),a&2){let e=t.$implicit;Xg(`value`,e.id),Zo(),yb(e.nome)}}function Vi(a,t){a&1&&(ia(0,`mat-error`),QC(1,`Escolha a fonte da fatura.`),vd())}function zi(a,t){if(a&1){let e=wC();ia(0,`p`,36),QC(1,` O extrato do app Bradesco Cartões (fatura em aberto) ou a fatura mensal do Bradesco e da Amazon (fatura fechada). Nada é gravado antes de você revisar. `),vd(),ia(2,`mat-form-field`)(3,`mat-label`),QC(4,`Fonte`),vd(),ia(5,`mat-select`,37),Qw(),gC(6,Oi,2,2,`mat-option`,35,un),vd(),ti$1(8,Vi,2,0,`mat-error`),vd(),ia(9,`div`,38)(10,`input`,39,1),rb(`change`,function(s){Hp(e);let d=IC();return Up(d.escolherArquivo(s))}),vd(),ia(12,`button`,40),rb(`click`,function(){Hp(e);let s=MC(11);return Up(s.click())}),ia(13,`mat-icon`),QC(14,`attach_file`),vd(),QC(15,` Escolher PDF `),vd(),ia(16,`span`,41),QC(17),vd()()}if(a&2){let e=IC();Zo(5),Xg(`formControl`,e.fonte),Jw(),Zo(),bC(e.fontes()),Zo(2),ni$1(e.fonte.hasError(`required`)?8:-1),Zo(9),yb(e.arquivo()?.name??`Nenhum arquivo escolhido`)}}function Ri(a,t){a&1&&(ia(0,`p`,5),QC(1),vd()),a&2&&(Zo(),yb(t))}function Bi(a,t){if(a&1){let e=wC();ia(0,`button`,42),rb(`click`,function(){Hp(e);let s=IC();return Up(s.voltar())}),ia(1,`mat-icon`),QC(2,`arrow_back`),vd(),QC(3,` Voltar `),vd()}if(a&2){let e=IC();Xg(`disabled`,e.carregando())}}function qi(a,t){if(a&1){let e=wC();ia(0,`button`,43),rb(`click`,function(){Hp(e);let s=IC();return Up(s.importar())}),QC(1),vd()}if(a&2){let e=IC();Xg(`disabled`,e.carregando()||e.competencia.invalid),Zo(),vb(` Importar (`,e.contagem().porDecisao.inserir,` novas, `,e.contagem().porDecisao.vincular,` confirmadas) `)}}function $i(a,t){if(a&1){let e=wC();ia(0,`button`,43),rb(`click`,function(){Hp(e);let s=IC();return Up(s.lerFatura())}),QC(1,` Ler fatura `),vd()}if(a&2){let e=IC();Xg(`disabled`,e.carregando())}}var ea=class a{importacoes=m(Kt);dialogRef=m(et);classificacoes=cn;ordemDasClasses=[`nova`,`existente`,`suspeita`,`ignorada`];rotulosDeDecisao=mn;fontes=Tt([]);fonte=new Oe(null,Ne.required);arquivo=Tt(null);competencia=new Oe(``,{nonNullable:!0,validators:[Ne.required,ar$1]});previa=Tt(null);decisoes=Tt({});carregando=Tt(!1);erro=Tt(null);contagem=hS(()=>{let t=this.previa(),e={nova:0,existente:0,suspeita:0,ignorada:0},n={vincular:0,inserir:0,ignorar:0};for(let s of t?.linhas??[])e[s.classificacao]++,n[this.decisaoDe(s)]++;return{porClasse:e,porDecisao:n}});totalConfere=hS(()=>{let t=this.previa();return!t?.total_da_fatura||t.total_da_fatura===t.total_lido});constructor(){m(c).listar().subscribe(t=>this.fontes.set(t.filter(e=>e.ativa)))}nomeDaFonte(){return this.fontes().find(t=>t.id===this.fonte.value)?.nome??``}escolherArquivo(t){let e=t.target;this.arquivo.set(e.files?.[0]??null),this.erro.set(null)}lerFatura(){if(this.fonte.invalid||!this.arquivo()){this.fonte.markAsTouched(),this.erro.set(this.arquivo()?null:`Escolha o PDF da fatura.`);return}this.carregarPrevia()}trocarCompetencia(){this.competencia.valid&&this.competencia.value!==this.previa()?.competencia&&this.carregarPrevia(this.competencia.value)}voltar(){this.previa.set(null),this.decisoes.set({}),this.erro.set(null)}decisaoDe(t){return this.decisoes()[t.indice]??t.decisao}decidir(t,e){this.decisoes.update(n=>{let s=R({},n);return e===t.decisao?delete s[t.indice]:s[t.indice]=e,s})}importar(){let t=this.previa();!t||this.carregando()||this.executar(this.importacoes.importar(this.fonte.value,this.arquivo(),t.competencia,this.decisoes()),e=>this.dialogRef.close(e.competencia))}carregarPrevia(t){this.executar(this.importacoes.previa(this.fonte.value,this.arquivo(),t),e=>{this.previa.set(e),this.decisoes.set({}),this.competencia.setValue(e.competencia)})}executar(t,e){this.carregando.set(!0),this.erro.set(null),t.subscribe({next:n=>{this.carregando.set(!1),e(n)},error:n=>{this.carregando.set(!1),this.erro.set(Ws(n,`Não foi possível ler a fatura.`))}})}static ɵfac=function(e){return new(e||a)};static ɵcmp=tt({type:a,selectors:[[`app-importar-fatura`]],decls:14,vars:5,consts:[[`competenciaDaFatura`,``],[`seletor`,``],[`mat-dialog-title`,``],[1,`importar`],[`mode`,`indeterminate`,1,`importar__progresso`],[`role`,`alert`,1,`importar__erro`],[1,`importar__acoes`],[`mat-button`,``,`type`,`button`,3,`disabled`],[1,`importar__espaco`],[`mat-button`,``,`type`,`button`,`mat-dialog-close`,``],[`mat-flat-button`,``,`type`,`button`,3,`disabled`],[1,`importar__origem`],[1,`importar__topo`],[1,`importar__competencia`],[`matInput`,``,`appMes`,``,`placeholder`,`mm/aaaa`,3,`dateChange`,`matDatepicker`,`formControl`,`readonly`],[`matIconSuffix`,``,3,`for`],[`appMes`,``],[1,`importar__total`],[`aria-label`,`Resumo da prévia`,1,`importar__contagem`],[3,`class`],[`role`,`table`,`aria-label`,`Linhas da fatura`,1,`importar__linhas`],[`role`,`row`,1,`importar__linha`,3,`importar__linha--ignorada`],[1,`importar__vazio`],[1,`importar__faltas`],[`role`,`row`,1,`importar__linha`],[`role`,`cell`,1,`importar__data`],[`role`,`cell`,1,`importar__descricao`],[1,`importar__vinculo`],[1,`importar__motivo`],[`role`,`cell`,1,`importar__parcela`],[`role`,`cell`,1,`importar__valor`],[`role`,`cell`],[`role`,`cell`,1,`importar__decisao`],[`panelWidth`,``,3,`value`],[`panelWidth`,``,3,`selectionChange`,`value`],[3,`value`],[1,`importar__explicacao`],[3,`formControl`],[1,`importar__arquivo`],[`type`,`file`,`accept`,`application/pdf,.pdf`,`hidden`,``,3,`change`],[`mat-stroked-button`,``,`type`,`button`,3,`click`],[1,`importar__nome-arquivo`],[`mat-button`,``,`type`,`button`,3,`click`,`disabled`],[`mat-flat-button`,``,`type`,`button`,3,`click`,`disabled`]],template:function(e,n){if(e&1&&(ia(0,`h2`,2),QC(1,`Importar fatura`),vd(),ia(2,`mat-dialog-content`,3),ti$1(3,Ci,1,0,`mat-progress-bar`,4),ti$1(4,Ti,31,19)(5,zi,18,3),ti$1(6,Ri,2,1,`p`,5),vd(),ia(7,`mat-dialog-actions`,6),ti$1(8,Bi,4,1,`button`,7),Jg(9,`span`,8),ia(10,`button`,9),QC(11,`Cancelar`),vd(),ti$1(12,qi,2,3,`button`,10)(13,$i,2,1,`button`,10),vd()),e&2){let s,d;Zo(3),ni$1(n.carregando()?3:-1),Zo(),ni$1((s=n.previa())?4:5,s),Zo(2),ni$1((d=n.erro())?6:-1,d),Zo(2),ni$1(n.previa()?8:-1),Zo(4),ni$1(n.previa()?12:13)}},dependencies:[un$1,Oa,Fa,mn$1,Ba,Pr,hn$1,Ir,Xi$1,tG,eG,gn$2,dn$1,pn$1,un$2,mn$2,Ot,Qn$1,At,Vt,nr$1,rr$1,Mt,wt,Ga,Ha,dn,sn,As,Ps,St,ga,CT,IT,ET],styles:[`.importar[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:12px;min-width:min(400px,80vw)}.importar__progresso[_ngcontent-%COMP%]{position:sticky;top:0}.importar__explicacao[_ngcontent-%COMP%], .importar__origem[_ngcontent-%COMP%], .importar__vazio[_ngcontent-%COMP%], .importar__faltas[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant);margin:0}.importar__arquivo[_ngcontent-%COMP%]{display:flex;align-items:center;gap:12px;flex-wrap:wrap}.importar__nome-arquivo[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant);overflow-wrap:anywhere}.importar__topo[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;gap:16px}.importar__competencia[_ngcontent-%COMP%]{width:12rem}.importar__total[_ngcontent-%COMP%]{display:flex;align-items:center;gap:6px;color:var(--%NS%mat-sys-on-surface-variant)}.importar__total[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-primary)}.importar__total--diverge[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%], .importar__total--diverge[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-error)}.importar__contagem[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:8px;list-style:none;margin:0;padding:0}.importar__selo[_ngcontent-%COMP%]{display:inline-block;padding:2px 8px;border-radius:999px;font:var(--%NS%mat-sys-label-medium);white-space:nowrap;background:var(--%NS%mat-sys-surface-container-highest);color:var(--%NS%mat-sys-on-surface)}.importar__selo--nova[_ngcontent-%COMP%]{background:var(--%NS%mat-sys-primary-container);color:var(--%NS%mat-sys-on-primary-container)}.importar__selo--suspeita[_ngcontent-%COMP%]{background:var(--%NS%mat-sys-tertiary-container);color:var(--%NS%mat-sys-on-tertiary-container)}.importar__selo--ignorada[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant)}.importar__linhas[_ngcontent-%COMP%]{display:flex;flex-direction:column}.importar__linha[_ngcontent-%COMP%]{display:grid;grid-template-columns:3rem minmax(0,1fr) 3rem 6.5rem 6.5rem 8rem;gap:8px;align-items:center;padding:6px 0;border-bottom:1px solid var(--%NS%mat-sys-outline-variant)}.importar__linha--ignorada[_ngcontent-%COMP%]{opacity:.55}.importar__data[_ngcontent-%COMP%], .importar__parcela[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant);font-variant-numeric:tabular-nums}.importar__descricao[_ngcontent-%COMP%]{display:flex;flex-direction:column;min-width:0}.importar__descricao[_ngcontent-%COMP%] > span[_ngcontent-%COMP%]{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.importar__vinculo[_ngcontent-%COMP%], .importar__motivo[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant)}.importar__valor[_ngcontent-%COMP%]{text-align:right;font-variant-numeric:tabular-nums}.importar__faltas[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-small);margin:8px 0 4px}.importar__faltas[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]{margin:4px 0 0}.importar__erro[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-error)}.importar__acoes[_ngcontent-%COMP%]{display:flex}.importar__espaco[_ngcontent-%COMP%]{flex:1}@media(max-width:640px){.importar__linha[_ngcontent-%COMP%]{grid-template-columns:3rem minmax(0,1fr) auto}.importar__descricao[_ngcontent-%COMP%]{grid-column:2/-1}.importar__parcela[_ngcontent-%COMP%]:empty{display:none}}`]})};var ma=`/api/avulsos`;var ta=class a{http=m(zy);criar(t){return this.http.post(`${ma}/`,t)}atualizar(t,e){return this.http.patch(`${ma}/${t}/`,e)}excluir(t){return this.http.delete(`${ma}/${t}/`)}static ɵfac=function(e){return new(e||a)};static ɵprov=O({token:a,factory:a.ɵfac,providedIn:`root`})};function Li(a,t){a&1&&(ia(0,`mat-error`),QC(1,`Informe a descrição.`),vd())}function Gi(a,t){a&1&&(ia(0,`mat-error`),QC(1,`Valor inválido (ex.: 1.234,56).`),vd())}function Xi(a,t){a&1&&(ia(0,`p`,6),QC(1),vd()),a&2&&(Zo(),yb(t))}function ji(a,t){if(a&1){let e=wC();ia(0,`button`,12),rb(`click`,function(){Hp(e);let s=IC();return Up(s.excluir())}),ia(1,`mat-icon`),QC(2,`delete`),vd(),QC(3,` Excluir `),vd()}if(a&2){let e=IC();Xg(`disabled`,e.salvando())}}var _t=class a{service=m(ta);dialogRef=m(et);dados=m(Gt$1);salvando=Tt(!1);erro=Tt(null);form=m(kr).group({descricao:[this.dados.avulso?.descricao??``,[Ne.required,Ne.maxLength(200)]],valor:[this.dados.avulso?Cn$1(this.dados.avulso.valor):``,[Ne.required,tr$1]]});salvar(){if(this.form.invalid||this.salvando()){this.form.markAllAsTouched();return}let t=this.form.controls.descricao.value.trim(),e=ya(this.form.controls.valor.value),{avulso:n,grupo:s,competencia:d}=this.dados;this.executar(n?this.service.atualizar(n.id,{descricao:t,valor:e}):this.service.criar({grupo:s,competencia:d,descricao:t,valor:e}))}excluir(){this.dados.avulso&&this.executar(this.service.excluir(this.dados.avulso.id))}executar(t){this.salvando.set(!0),this.erro.set(null),t.subscribe({next:()=>this.dialogRef.close(!0),error:e=>{this.salvando.set(!1),this.erro.set(Ws(e))}})}static ɵfac=function(e){return new(e||a)};static ɵcmp=tt({type:a,selectors:[[`app-form-avulso`]],decls:25,vars:12,consts:[[`mat-dialog-title`,``],[3,`ngSubmit`,`formGroup`],[1,`form-avulso`],[1,`form-avulso__explicacao`],[`matInput`,``,`formControlName`,`descricao`,3,`placeholder`],[`matInput`,``,`formControlName`,`valor`,`inputmode`,`decimal`,`placeholder`,`0,00`],[`role`,`alert`,1,`form-avulso__erro`],[1,`form-avulso__acoes`],[`mat-button`,``,`type`,`button`,1,`form-avulso__excluir`,3,`disabled`],[1,`form-avulso__espaco`],[`mat-button`,``,`type`,`button`,`mat-dialog-close`,``],[`mat-flat-button`,``,`type`,`submit`,3,`disabled`],[`mat-button`,``,`type`,`button`,1,`form-avulso__excluir`,3,`click`,`disabled`]],template:function(e,n){if(e&1&&(ia(0,`h2`,0),QC(1),lS(2,`competencia`),vd(),ia(3,`form`,1),rb(`ngSubmit`,function(){return n.salvar()}),ia(4,`mat-dialog-content`,2)(5,`p`,3),QC(6,` Só neste mês. Para algo que se repete, cadastre um recorrente. `),vd(),ia(7,`mat-form-field`)(8,`mat-label`),QC(9,`Descrição`),vd(),ia(10,`input`,4),Qw(),vd(),ti$1(11,Li,2,0,`mat-error`),vd(),ia(12,`mat-form-field`)(13,`mat-label`),QC(14,`Valor (R$)`),vd(),ia(15,`input`,5),Qw(),vd(),ti$1(16,Gi,2,0,`mat-error`),vd(),ti$1(17,Xi,2,1,`p`,6),vd(),ia(18,`mat-dialog-actions`,7),ti$1(19,ji,4,1,`button`,8),Jg(20,`span`,9),ia(21,`button`,10),QC(22,`Cancelar`),vd(),ia(23,`button`,11),QC(24,`Salvar`),vd()()()),e&2){let s;Zo(),Db(` `,n.dados.avulso?`Editar`:`Novo`,` `,n.dados.grupo===`rendimento`?`rendimento`:`gasto fixo`,` de `,dS(2,10,n.dados.competencia),`
`),Zo(2),Xg(`formGroup`,n.form),Zo(7),Xg(`placeholder`,n.dados.grupo===`rendimento`?`Ex.: Icloud (Natalia)`:`Ex.: Docs moto`),Jw(),Zo(),ni$1(n.form.controls.descricao.hasError(`required`)?11:-1),Zo(4),Jw(),Zo(),ni$1(n.form.controls.valor.invalid?16:-1),Zo(),ni$1((s=n.erro())?17:-1,s),Zo(2),ni$1(n.dados.avulso?19:-1),Zo(4),Xg(`disabled`,n.salvando())}},dependencies:[Pr,Tr,hn$1,Ir,Rr,Et,Ji$1,tG,eG,gn$2,dn$1,pn$1,un$2,mn$2,Ot,Qn$1,At,nr$1,Mt,wt,Ga,Ha,ga],styles:[`.form-avulso[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:8px;min-width:min(400px,80vw)}.form-avulso__explicacao[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant)}.form-avulso__erro[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-error)}.form-avulso__acoes[_ngcontent-%COMP%]{display:flex}.form-avulso__espaco[_ngcontent-%COMP%]{flex:1}.form-avulso__excluir[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-error)}`]})};function Hi(a,t){a&1&&QC(0,` Valor estimado pelo último informado. Informe o valor real da conta deste mês. `)}function Ui(a,t){a&1&&QC(0,` Valor real informado para este mês. `)}function Qi(a,t){if(a&1&&ti$1(0,Hi,1,0)(1,Ui,1,0),a&2){let e=IC();ni$1(e.dados.item.pendente?0:1)}}function Zi(a,t){a&1&&QC(0,` Muda o valor só neste mês. Para mudar daqui em diante, faça um reajuste no recorrente. `)}function Wi(a,t){a&1&&(ia(0,`mat-error`),QC(1,`Valor inválido (ex.: 1.234,56).`),vd())}function Yi(a,t){a&1&&(ia(0,`p`,5),QC(1),vd()),a&2&&(Zo(),yb(t))}function Ji(a,t){if(a&1){let e=wC();ia(0,`button`,11),rb(`click`,function(){Hp(e);let s=IC();return Up(s.desfazer())}),QC(1),vd()}if(a&2){let e=IC();Xg(`disabled`,e.salvando()),Zo(),wd(` `,e.dados.item.variavel?`Voltar à estimativa`:`Voltar ao valor previsto`,` `)}}var aa=class a{service=m(fa);dialogRef=m(et);dados=m(Gt$1);salvando=Tt(!1);erro=Tt(null);form=m(kr).group({valor:[Cn$1(this.dados.item.valor),[Ne.required,tr$1]]});temValorDoMes=this.dados.item.ajustado||this.dados.item.variavel&&!this.dados.item.pendente;salvar(){if(this.form.invalid){this.form.markAllAsTouched();return}let{item:t,competencia:e}=this.dados;this.executar(this.service.definirNoMes(t.id,e,ya(this.form.controls.valor.value)))}desfazer(){let{item:t,competencia:e}=this.dados;this.executar(this.service.limparNoMes(t.id,e))}executar(t){this.salvando.set(!0),this.erro.set(null),t.subscribe({next:()=>this.dialogRef.close(!0),error:e=>{this.salvando.set(!1),this.erro.set(Ws(e))}})}static ɵfac=function(e){return new(e||a)};static ɵcmp=tt({type:a,selectors:[[`app-valor-do-mes`]],decls:21,vars:11,consts:[[`mat-dialog-title`,``],[3,`ngSubmit`,`formGroup`],[1,`valor-do-mes`],[1,`valor-do-mes__explicacao`],[`matInput`,``,`formControlName`,`valor`,`inputmode`,`decimal`,`cdkFocusInitial`,``],[`role`,`alert`,1,`valor-do-mes__erro`],[1,`valor-do-mes__acoes`],[`mat-button`,``,`type`,`button`,3,`disabled`],[1,`valor-do-mes__espaco`],[`mat-button`,``,`type`,`button`,`mat-dialog-close`,``],[`mat-flat-button`,``,`type`,`submit`,3,`disabled`],[`mat-button`,``,`type`,`button`,3,`click`,`disabled`]],template:function(e,n){if(e&1&&(ia(0,`h2`,0),QC(1),lS(2,`competencia`),vd(),ia(3,`form`,1),rb(`ngSubmit`,function(){return n.salvar()}),ia(4,`mat-dialog-content`,2)(5,`p`,3),ti$1(6,Qi,2,1)(7,Zi,1,0),vd(),ia(8,`mat-form-field`)(9,`mat-label`),QC(10),vd(),ia(11,`input`,4),Qw(),vd(),ti$1(12,Wi,2,0,`mat-error`),vd(),ti$1(13,Yi,2,1,`p`,5),vd(),ia(14,`mat-dialog-actions`,6),ti$1(15,Ji,2,2,`button`,7),Jg(16,`span`,8),ia(17,`button`,9),QC(18,`Cancelar`),vd(),ia(19,`button`,10),QC(20,`Salvar`),vd()()()),e&2){let s;Zo(),vb(``,n.dados.item.descricao,` · `,dS(2,9,n.dados.competencia)),Zo(2),Xg(`formGroup`,n.form),Zo(3),ni$1(n.dados.item.variavel?6:7),Zo(4),yb(n.dados.item.variavel?`Valor real (R$)`:`Valor neste mês (R$)`),Zo(),Jw(),Zo(),ni$1(n.form.controls.valor.invalid?12:-1),Zo(),ni$1((s=n.erro())?13:-1,s),Zo(2),ni$1(n.temValorDoMes?15:-1),Zo(4),Xg(`disabled`,n.salvando())}},dependencies:[Pr,Tr,hn$1,Ir,Rr,Et,Ji$1,tG,eG,gn$2,dn$1,pn$1,un$2,mn$2,Ot,Qn$1,At,nr$1,Ga,Ha,ga],styles:[`.valor-do-mes[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:8px;min-width:min(400px,80vw)}.valor-do-mes__explicacao[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant)}.valor-do-mes__erro[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-error)}.valor-do-mes__acoes[_ngcontent-%COMP%]{display:flex}.valor-do-mes__espaco[_ngcontent-%COMP%]{flex:1}`]})};var Ki=(a,t)=>t.valor;var er=(a,t)=>t.fonte.id;var tr=(a,t)=>t.tipo+t.id;var ar=(a,t)=>t.id;function nr(a,t){if(a&1&&(ia(0,`mat-option`,4),QC(1),lS(2,`competencia`),vd()),a&2){let e=t.$implicit;Xg(`value`,e),Zo(),yb(dS(2,2,e))}}function ir(a,t){a&1&&(ia(0,`p`,9),QC(1),vd()),a&2&&(Zo(),yb(t))}function rr(a,t){a&1&&QC(0,` estimado `)}function or(a,t){a&1&&QC(0,` ajustado `)}function lr(a,t){a&1&&QC(0,` família `)}function sr(a,t){a&1&&QC(0,` só este mês `)}function dr(a,t){if(a&1){let e=wC();ia(0,`button`,19),rb(`click`,function(){let s=Hp(e).$implicit,d=IC().$implicit,f=IC(2);return Up(f.abrirItem(s,d.valor))}),ia(1,`span`,20),QC(2),vd(),ia(3,`span`,21),ti$1(4,rr,1,0)(5,or,1,0)(6,lr,1,0)(7,sr,1,0),vd(),ia(8,`span`,22),QC(9),lS(10,`currency`),vd()()}if(a&2){let e=t.$implicit;Zo(2),yb(e.descricao),Zo(2),ni$1(e.pendente?4:e.ajustado?5:e.familia?6:e.tipo===`avulso`?7:-1),Zo(4),ln$1(`mes__valor--estimado`,e.pendente),Zo(),yb(dS(10,5,e.valor))}}function cr(a,t){a&1&&(ia(0,`p`,14),QC(1,` Nada neste mês. `),ia(2,`a`,23),QC(3,`Cadastre os recorrentes`),vd(),QC(4,`. `),vd())}function mr(a,t){if(a&1){let e=wC();ia(0,`mat-card`,13)(1,`mat-card-header`,15)(2,`mat-card-title`),QC(3),vd(),ia(4,`mat-card-subtitle`),QC(5),lS(6,`currency`),vd(),ia(7,`button`,16),rb(`click`,function(){let s=Hp(e).$implicit,d=IC(2);return Up(d.novoAvulso(s.valor))}),ia(8,`mat-icon`),QC(9,`add`),vd()()(),ia(10,`mat-card-content`,17),gC(11,dr,11,7,`button`,18,tr,!1,cr,5,0,`p`,14),vd()()}if(a&2){let e=t.$implicit;Zo(3),yb(e.titulo),Zo(2),yb(dS(6,5,e.total)),Zo(2),Xg(`title`,`Adicionar só neste mês`),ei$1(`aria-label`,`Adicionar `+e.titulo.toLowerCase()+` só deste mês`),Zo(4),bC(e.itens)}}function pr(a,t){if(a&1){let e=wC();ia(0,`button`,16),rb(`click`,function(){Hp(e);let s=IC().$implicit,d=IC(2);return Up(d.novaCompra(s.fonte.id))}),ia(1,`mat-icon`),QC(2,`add`),vd()()}if(a&2){let e=IC().$implicit;Xg(`title`,`Nova compra em `+e.fonte.nome),ei$1(`aria-label`,`Nova compra em `+e.fonte.nome)}}function ur(a,t){if(a&1){let e=wC();ia(0,`button`,19),rb(`click`,function(){let s=Hp(e).$implicit,d=IC(3);return Up(d.abrirLancamento(s))}),ia(1,`span`,20),QC(2),vd(),ia(3,`span`,21),QC(4),vd(),ia(5,`span`,22),QC(6),lS(7,`currency`),vd()()}if(a&2){let e=t.$implicit;ln$1(`mes__lancamento--importado`,e.origem===`importacao`),Zo(2),yb(e.descricao),Zo(2),yb(e.familia?`família`:e.parcela),Zo(2),yb(dS(7,5,e.valor))}}function _r(a,t){a&1&&(ia(0,`p`,14),QC(1,`Nenhum lançamento.`),vd())}function br(a,t){if(a&1&&(ia(0,`mat-card`,13)(1,`mat-card-header`,15)(2,`mat-card-title`),QC(3),vd(),ia(4,`mat-card-subtitle`),QC(5),lS(6,`currency`),vd(),ti$1(7,pr,3,2,`button`,24),vd(),ia(8,`mat-card-content`,17),gC(9,ur,8,7,`button`,25,ar,!1,_r,2,0,`p`,14),vd()()),a&2){let e=t.$implicit;Zo(3),yb(e.fonte.nome),Zo(2),yb(dS(6,4,e.total)),Zo(2),ni$1(e.fonte.ativa?7:-1),Zo(2),bC(e.lancamentos)}}function fr(a,t){a&1&&(ia(0,`p`,14),QC(1,` Nenhuma fonte cadastrada. `),ia(2,`a`,26),QC(3,`Cadastre os cartões e o dinheiro`),vd(),QC(4,` para lançar compras. `),vd())}function gr(a,t){if(a&1&&(ia(0,`section`,10)(1,`div`)(2,`span`),QC(3,`Rendimentos`),vd(),ia(4,`strong`),QC(5),lS(6,`currency`),vd()(),ia(7,`div`)(8,`span`),QC(9,`Fixas`),vd(),ia(10,`strong`),QC(11),lS(12,`currency`),vd()(),ia(13,`div`)(14,`span`),QC(15,`Dinheiro e contas`),vd(),ia(16,`strong`),QC(17),lS(18,`currency`),vd()(),ia(19,`div`)(20,`span`),QC(21,`Cartões`),vd(),ia(22,`strong`),QC(23),lS(24,`currency`),vd()(),ia(25,`div`,11)(26,`span`),QC(27,`Saldo`),vd(),ia(28,`strong`),QC(29),lS(30,`currency`),vd()()(),ia(31,`section`,12),gC(32,mr,14,7,`mat-card`,13,Ki),gC(34,br,12,6,`mat-card`,13,er),vd(),ti$1(36,fr,5,0,`p`,14)),a&2){let e=t,n=IC();Zo(5),yb(dS(6,8,e.resumo.total_rendimentos)),Zo(6),yb(dS(12,10,e.resumo.total_fixas)),Zo(6),yb(dS(18,12,e.resumo.total_dinheiro_e_contas)),Zo(6),yb(dS(24,14,e.resumo.total_cartoes)),Zo(2),ln$1(`mes__saldo--negativo`,n.negativo(e.resumo.saldo)),Zo(4),yb(dS(30,16,e.resumo.saldo)),Zo(3),bC(n.grupos()),Zo(2),bC(e.fontes),Zo(2),ni$1(e.fontes.length?-1:36)}}var _n=class a{meses=m(qt);dialog=m(Ut$1);router=m(ue);route=m(G);recarregar$=new gn$1(void 0);competencia=po(this.route.paramMap.pipe(ae(t=>t.get(`competencia`)??``)),{requireSync:!0});visao=Tt(null);horizonte=Tt([]);erro=Tt(null);anterior=hS(()=>this.navegavel(-1));seguinte=hS(()=>this.navegavel(1));opcoes=hS(()=>{let t=this.horizonte().map(n=>n.competencia),e=this.competencia();return t.includes(e)||!e?t:[...t,e].sort()});grupos=hS(()=>{let t=this.visao();return t?[{valor:`rendimento`,titulo:`Rendimentos`,itens:t.rendimentos,total:t.resumo.total_rendimentos},{valor:`fixa`,titulo:`Fixas`,itens:t.fixas,total:t.resumo.total_fixas}]:[]});constructor(){this.recarregar$.pipe(mc(()=>this.meses.horizonte().pipe(pc(()=>Qr([])))),ho()).subscribe(t=>this.horizonte.set(t)),fc([this.route.paramMap,this.recarregar$]).pipe(ae(([t])=>t.get(`competencia`)??``),Gi$1(()=>this.erro.set(null)),mc(t=>this.meses.visao(t).pipe(pc(e=>(this.erro.set(Ws(e,`Não foi possível carregar o mês.`)),Qr(null))))),ho()).subscribe(t=>this.visao.set(t))}irPara(t){this.router.navigate([`/meses`,t])}novaCompra(t=null){this.abrirCompra(null,t)}importarFatura(){this.dialog.open(ea,{width:`min(960px, 95vw)`,maxWidth:`95vw`,autoFocus:`first-tabbable`}).afterClosed().pipe(st$1(Boolean)).subscribe(t=>{this.irPara(t),this.recarregar$.next()})}abrirLancamento(t){t.compra!==null?this.abrirCompra(t.compra):t.familia!==null?this.abrirFamilia(t.familia):t.tipo===`estorno`&&this.aoFechar(this.dialog.open(ut,{data:{compraId:null,estornoId:t.id}}))}novoAvulso(t){this.aoFechar(this.dialog.open(_t,{data:{grupo:t,competencia:this.competencia(),avulso:null}}))}abrirItem(t,e){if(t.familia){this.abrirFamilia(t.familia);return}let n=this.competencia();this.aoFechar(t.tipo===`recorrente`?this.dialog.open(aa,{data:{item:t,competencia:n}}):this.dialog.open(_t,{data:{grupo:e,competencia:n,avulso:t}}))}negativo(t){return t.startsWith(`-`)}abrirCompra(t,e=null){this.aoFechar(this.dialog.open(ut,{data:{compraId:t,fonteId:e},autoFocus:e===null?`first-tabbable`:`.form-compra__descricao`}))}abrirFamilia(t){this.aoFechar(this.dialog.open(Jt,{data:{familiaId:t}}))}aoFechar(t){t.afterClosed().pipe(st$1(Boolean)).subscribe(()=>this.recarregar$.next())}navegavel(t){try{return u(this.competencia(),t)}catch{return null}}static ɵfac=function(e){return new(e||a)};static ɵcmp=tt({type:a,selectors:[[`app-visao-mensal`]],decls:22,vars:5,consts:[[1,`mes__cabecalho`],[1,`mes__navegacao`],[`mat-icon-button`,``,`type`,`button`,`aria-label`,`Mês anterior`,3,`click`,`disabled`],[`aria-label`,`Escolher mês`,1,`mes__seletor`,3,`selectionChange`,`value`],[3,`value`],[`mat-icon-button`,``,`type`,`button`,`aria-label`,`Mês seguinte`,3,`click`,`disabled`],[1,`mes__acoes`],[`mat-stroked-button`,``,`type`,`button`,1,`mes__importar`,3,`click`],[`mat-flat-button`,``,`type`,`button`,1,`mes__nova-compra`,3,`click`],[`role`,`alert`,1,`mes__erro`],[`aria-label`,`Resumo do mês`,1,`mes__resumo`],[1,`mes__saldo`],[1,`mes__blocos`],[`appearance`,`outlined`,1,`mes__bloco`],[1,`mes__vazio`],[1,`mes__bloco-cabecalho`],[`mat-icon-button`,``,`type`,`button`,1,`mes__adicionar`,3,`click`,`title`],[1,`mes__bloco-conteudo`],[`type`,`button`,1,`mes__lancamento`],[`type`,`button`,1,`mes__lancamento`,3,`click`],[1,`mes__descricao`],[1,`mes__parcela`],[1,`mes__valor`],[`routerLink`,`/recorrentes`],[`mat-icon-button`,``,`type`,`button`,1,`mes__adicionar`,3,`title`],[`type`,`button`,1,`mes__lancamento`,3,`mes__lancamento--importado`],[`routerLink`,`/fontes`]],template:function(e,n){if(e&1&&(ia(0,`header`,0)(1,`div`,1)(2,`button`,2),rb(`click`,function(){return n.irPara(n.anterior())}),ia(3,`mat-icon`),QC(4,`chevron_left`),vd()(),ia(5,`mat-select`,3),rb(`selectionChange`,function(d){return n.irPara(d.value)}),gC(6,nr,3,4,`mat-option`,4,hC),vd(),ia(8,`button`,5),rb(`click`,function(){return n.irPara(n.seguinte())}),ia(9,`mat-icon`),QC(10,`chevron_right`),vd()()(),ia(11,`div`,6)(12,`button`,7),rb(`click`,function(){return n.importarFatura()}),ia(13,`mat-icon`),QC(14,`upload_file`),vd(),QC(15,` Importar fatura `),vd(),ia(16,`button`,8),rb(`click`,function(){return n.novaCompra()}),ia(17,`mat-icon`),QC(18,`add`),vd(),QC(19,` Nova compra `),vd()()(),ti$1(20,ir,2,1,`p`,9),ti$1(21,gr,37,18)),e&2){let s,d;Zo(2),Xg(`disabled`,!n.anterior()),Zo(3),Xg(`value`,n.competencia()),Zo(),bC(n.opcoes()),Zo(2),Xg(`disabled`,!n.seguinte()),Zo(12),ni$1((s=n.erro())?20:-1,s),Zo(),ni$1((d=n.visao())?21:-1,d)}},dependencies:[Nt,tG,eG,Zx,j,_,k,T,z,A,Mt,wt,As,Ps,St,CT,ga],styles:[`[_nghost-%COMP%]{display:flex;flex-direction:column;height:100%}.mes__cabecalho[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:12px;margin-bottom:16px}.mes__acoes[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:8px}.mes__navegacao[_ngcontent-%COMP%]{display:flex;align-items:center;gap:4px}.mes__seletor[_ngcontent-%COMP%]{width:14rem;font:var(--%NS%mat-sys-title-large)}.mes__resumo[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:24px;padding:12px 16px;margin-bottom:16px;border-radius:12px;background:var(--%NS%mat-sys-surface-container)}.mes__resumo[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]{display:flex;flex-direction:column}.mes__resumo[_ngcontent-%COMP%]   span[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-label-medium);color:var(--%NS%mat-sys-on-surface-variant)}.mes__resumo[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{font:var(--%NS%mat-sys-title-medium)}.mes__saldo--negativo[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-error)}.mes__blocos[_ngcontent-%COMP%]{flex:1;min-height:20rem;display:flex;gap:16px;align-items:stretch;overflow-x:auto;overflow-y:hidden;padding-bottom:8px;scroll-snap-type:x proximity}.mes__bloco[_ngcontent-%COMP%]{flex:0 0 min(320px,85vw);max-height:100%;display:flex;flex-direction:column;scroll-snap-align:start}.mes__bloco-conteudo[_ngcontent-%COMP%]{flex:1;min-height:0;overflow-y:auto}.mes__lancamento[_ngcontent-%COMP%]{all:unset;box-sizing:border-box;width:100%;display:grid;grid-template-columns:1fr auto auto;gap:8px;padding:6px 4px;border-bottom:1px solid var(--%NS%mat-sys-outline-variant);cursor:pointer}.mes__lancamento[_ngcontent-%COMP%]:hover{background:var(--%NS%mat-sys-surface-container-high)}.mes__lancamento[_ngcontent-%COMP%]:focus-visible{outline:2px solid var(--%NS%mat-sys-primary)}.mes__lancamento--importado[_ngcontent-%COMP%]   .mes__descricao[_ngcontent-%COMP%]{background:var(--%NS%mat-sys-tertiary-container);border-radius:4px;padding:0 4px}.mes__descricao[_ngcontent-%COMP%]{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.mes__parcela[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant);font:var(--%NS%mat-sys-body-small);align-self:center}.mes__valor[_ngcontent-%COMP%]{text-align:right;font-variant-numeric:tabular-nums}.mes__bloco-cabecalho[_ngcontent-%COMP%]{position:relative}.mes__adicionar[_ngcontent-%COMP%]{position:absolute;top:4px;right:4px}.mes__valor--estimado[_ngcontent-%COMP%]{font-style:italic;color:var(--%NS%mat-sys-on-surface-variant)}.mes__vazio[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-on-surface-variant)}.mes__erro[_ngcontent-%COMP%]{color:var(--%NS%mat-sys-error)}@media(max-width:599.98px){.mes__cabecalho[_ngcontent-%COMP%]{gap:8px;margin-bottom:12px}.mes__navegacao[_ngcontent-%COMP%]{width:100%}.mes__seletor[_ngcontent-%COMP%]{flex:1;width:auto}.mes__acoes[_ngcontent-%COMP%]{width:100%}.mes__acoes[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{flex:1}.mes__resumo[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(2,1fr);gap:12px 16px;margin-bottom:12px}.mes__saldo[_ngcontent-%COMP%]{grid-column:1/-1}}`]})};export{_n as VisaoMensalComponent};