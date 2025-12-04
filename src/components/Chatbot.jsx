'use client';

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import CloseIcon from "@mui/icons-material/Close";
import React from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

export default function Chatbot(){
 const [showChatbot, setShowChatbot] = useState(false);

  // Payload (can be replaced with real dynamic values)
  const payload = {
    userId: "11235679",
    deviceId: "12",
    projectId: "8GT-1Wc-vDn-SvY",
    apiKey:
      "eyJhbGciOiJIUzI1NiJ9.eyJwcm9qZWN0SWQiOiI4R1QtMVdjLXZEbi1TdlkifQ.yK0cXKkztl2TUg7_r6cwY-NWbIdTQcfJTUqB6hDKCj8",
    iat: 1516239022,
  };

  const chatbotURL = `https://alphaapi.myreco.in/myreco_chatbot/?web=true&token=${payload.apiKey}`;
    return(
    <>
        <AnimatePresence mode="wait">
          {!showChatbot ? (
            // 💬 Floating Button
            <motion.button
              key="chatbot-button"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              transition={{ duration: 0.25 }}
              onClick={() => setShowChatbot(true)}
              aria-label="Open chatbot"
              className={`fixed h-35 w-35 bottom-5 right-5  text-white  rounded-full shadow-xl  z-50 ${showChatbot? 'hidden' : ''}`}
            >
              {/* 💬 */}
              <DotLottieReact
                   src="https://lottie.host/7e8ffe2c-f103-4c7b-9872-70e36a6b8689/3JyiFbbNMB.lottie"
                   loop
                   autoplay
                /> 
            </motion.button>
          ) : (
            // 🪟 Chatbot Frame
            <motion.div
              key="chatbot-frame"
              initial={{ opacity: 0, y: 60 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 60 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className={`fixed lg:bottom-6  lg:right-6 lg:h-[88%] lg:w-[30%]  h-full w-full flex flex-col  backdrop-blur-md shadow-3xl rounded-2xl  bottom-0  z-50 ${showChatbot? '' : 'hidden'}` } 
            >
              {/* Header */}
              <div className="flex justify-end items-center  text-white px-3 py-2">
                <button
                  onClick={() => setShowChatbot(false)}
                  className="flex items-center gap-1 hover:opacity-80 transition-opacity"
                  aria-label="Close chatbot"
                >
                  <span className="text-sm">Close</span>
                  <CloseIcon fontSize="small" />
                </button>
              </div>

              {/* Iframe Container */}
              <div className="flex-1">
                <iframe
                  title="MyReco Chatbot"
                  src={chatbotURL}
                  className="h-full w-full border-none rounded-sm"
                  loading="lazy"
                  allow="microphone; camera"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </>
    )
}