<template>
  <div class="dashboardConatiner">
    <a-typography>
      <a-typography-title style="margin: 0; margin-bottom: 20px">
        main home dashboard
      </a-typography-title>
    </a-typography>

    <div style="margin-bottom: 20px">
      <a-typography-title :heading="5"> 测试自定义主题颜色 </a-typography-title>
      <a-space>
        <div class="testBlock" :style="{ background: color }"></div>
        <input type="color" v-model="color" />
        <div class="show">
          <pre style="white-space: pre; line-height: 1.5"
            >{{ showObject }}
            </pre
          >
        </div>
        <a-button @click="handleClick">测试</a-button>
      </a-space>
    </div>

    <a-space>
      <a-space direction="vertical">
        <a-space>
          <a-button type="primary">Primary</a-button>
          <a-button>Default</a-button>
          <a-button type="dashed">Dashed</a-button>
          <a-button type="outline">Outline</a-button>
          <a-button type="text">Text</a-button>
        </a-space>
        <a-space>
          <a-button type="primary" status="success">Primary</a-button>
          <a-button status="success">Default</a-button>
          <a-button type="dashed" status="success">Dashed</a-button>
          <a-button type="outline" status="success">Outline</a-button>
          <a-button type="text" status="success">Text</a-button>
        </a-space>
        <a-space>
          <a-button type="primary" status="warning">Primary</a-button>
          <a-button status="warning">Default</a-button>
          <a-button type="dashed" status="warning">Dashed</a-button>
          <a-button type="outline" status="warning">Outline</a-button>
          <a-button type="text" status="warning">Text</a-button>
        </a-space>
        <a-space>
          <a-button type="primary" status="danger">Primary</a-button>
          <a-button status="danger">Default</a-button>
          <a-button type="dashed" status="danger">Dashed</a-button>
          <a-button type="outline" status="danger">Outline</a-button>
          <a-button type="text" status="danger">Text</a-button>
        </a-space>
      </a-space>
      <a-space class="rightView">
        <img class="logo" src="@/assets/logo.png" alt="" />
        <div class="colorBox" :style="{ background: boxBg }"></div>
        <a-input-number v-model="deg" :min="0" :max="360" @change="degChange" />
      </a-space>
    </a-space>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue";
const color = ref("#000000");
const deg = ref(0);
const boxBg = ref("hsl(0, 100%, 50%)");

// 负责展示
const showObject = {
  color: color
};

function handleClick() {
  console.log(color.value);
  // const colorList = fenlei(color.value)

  const ji = [19, -3, -22];
  const ji1 = [-16, -44, -48];
  // const rgbvalue = hslToRgb(colorList[0], colorList[1], colorList[2]);
  const defaultRGBValue = set16ToRgb(color.value);
  console.log(defaultRGBValue, "defaultRGBValue");
  const hoverRGB = defaultRGBValue.map((item, index) => {
    const value = item + ji[index];
    if (value < 0) return 0;
    else if (value > 255) return 255;
    else return value;
  });
  const activeRGB = defaultRGBValue.map((item, index) => {
    const value = item + ji1[index];
    if (value < 0) return 0;
    else if (value > 255) return 255;
    else return value;
  });
  console.log(activeRGB, "activeRGB");
  const styles = `--primary-6  :${defaultRGBValue.join(",")};
    --primary-color : ${defaultRGBValue.join(",")};
    --primary-5 : ${hoverRGB.join(",")}; 
    --primary-7 : ${activeRGB.join(",")}
    `;

  document.body.setAttribute("theme-color", "customize");
  document.body.setAttribute("style", styles);
}

function degChange(deg) {
  // #197700
  console.log(deg);
  // const hex = "#ff0000";
  // rgb(128,255,0)
  const hsl = "hsl(0deg 100% 50%)";
  // const rgb = set16ToRgb(hex);
  const nhsl = `hsl(${(0 + deg) % 360}deg 100% 50%)`;
  boxBg.value = nhsl;
  // const HSL = ""
}

// 将十六进制颜色值 拆分 两位一组
function fenlei(color = "") {
  const regex = /([a-f\d]{2})/gi; // 匹配两位十六进制字符的正则表达式
  const result = color.match(regex); // 使用正则表达式匹配颜色值
  return result;
}

function set16ToRgb(str) {
  var reg = /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/;
  if (!reg.test(str)) {
    return;
  }
  let newStr = str.toLowerCase().replace(/\#/g, "");
  let len = newStr.length;
  if (len == 3) {
    let t = "";
    for (var i = 0; i < len; i++) {
      t += newStr.slice(i, i + 1).concat(newStr.slice(i, i + 1));
    }
    newStr = t;
  }
  let arr = []; //将字符串分隔，两个两个的分隔
  for (var i = 0; i < 6; i = i + 2) {
    let s = newStr.slice(i, i + 2);
    arr.push(parseInt("0x" + s));
  }
  return arr;
  // return arr.join(",")
  // return "rgb(" + arr.join(",") + ")";
}

/**
 * RGB 颜色值转换为 HSL.
 * 转换公式参考自 http://en.wikipedia.org/wiki/HSL_color_space.
 * r, g, 和 b 需要在 [0, 255] 范围内
 * 返回的 h, s, 和 l 在 [0, 1] 之间
 *
 * @param   Number  r       红色色值
 * @param   Number  g       绿色色值
 * @param   Number  b       蓝色色值
 * @return  Array           HSL各值数组
 */

function rgbToHsl(r, g, b) {
  (r /= 255), (g /= 255), (b /= 255);
  var max = Math.max(r, g, b),
    min = Math.min(r, g, b);
  var h,
    s,
    l = (max + min) / 2;

  if (max == min) {
    h = s = 0; // achromatic
  } else {
    var d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }

  return [h, s, l];
}
</script>

<style lang="less" scoped>
.dashboardConatiner {
  padding: 20px;
  background-color: @pageBg;
  .testBlock {
    width: 200px;
    height: 200px;
    background-color: rgb(0, 0, 0);
  }
  .show {
    height: 200px;
    margin-left: 20px;
  }
  .rightView {
    filter: hue-rotate(0deg);
    .logo {
      width: 300px;
    }
    .colorBox {
      width: 200px;
      height: 200px;
      background-color: #ff0000;
    }
  }
}
</style>
