import {createWidget, widget, align}  from "@zos/ui";
import { log as Logger } from "@zos/utils";
import { TEXT_STYLE } from "zosLoader:./index.page.[pf].layout.js";

const logger = Logger.getLogger("helloworld");
const plan =  {
  warmup: 300,
  run: 60,
  walk: 60,
  repeats: 4,
  cooldown: 300
}

const totalSeconds = plan.warmup + plan.repeats * (plan.run + plan.walk) + plan.cooldown
const totalMinutes = totalSeconds / 60
Page({
  onInit() {
    logger.debug("page onInit invoked");
  },
  build() {
    createWidget(widget.TEXT, {
      x: 0,
      y: 150,
      w:390,
      h: 80,
      text: totalMinutes + "min",
      text_size: 42,
      color: 0xff923e,
      align_h : align.CENTER_H,
      align_v: align.CENTER_V,
    }),
    createWidget(widget.BUTTON, {
      x:65,
      y:324,
      w:260,
      h:76,
      radius:38,
      normal_color:0xff923e,
      press_color:0xe47820,
      text: "Details",
      text_size: 28,

      click_func: () => {
        console.log("Details clicked")
      }
    })
  },
  onDestroy() {
    logger.debug("page onDestroy invoked");
  },
});
