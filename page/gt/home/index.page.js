import {createWidget, widget, align, prop}  from "@zos/ui";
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
    let showDetails = false

    const title = createWidget(widget.TEXT, {
      x: 70,
      y:80,
      w:300,
      h:80,
      text: "TODAY'S RUN",
      color:0xffffff, 
      text_size: 36
    })

    const button = createWidget(widget.BUTTON, {
      x: 95,
      y:200,
      w:200,
      h:80,
      text: 'Details',
      normal_color: 0xff923e,
      press_color: 0xe47820,

      click_func: () => {
        showDetails = !showDetails

        title.setProperty(
          prop.TEXT,
          showDetails ? '4 rounds' : "TODAY'S RUN",
        )

        button.setProperty(
          prop.TEXT,
          showDetails ? 'Back' : 'Details'
        )
      }
    })
  },
  onDestroy() {
    logger.debug("page onDestroy invoked");
  },
});
