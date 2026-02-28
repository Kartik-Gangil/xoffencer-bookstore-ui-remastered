import React, { useState } from 'react';
import { Container, Box } from '@mui/material';
import { motion, AnimatePresence } from 'framer-motion';

// Import our new slide components and navigation
import { GeneralInquirySlide } from './contact-slides/GeneralInquirySlide';
import { PublicationInquirySlide } from './contact-slides/PublicationInquirySlide';
import { LocationsSlide } from './contact-slides/LocationsSlide';
import ContactTabNavigation from '../components/ui/ContactTabNavigation';

const slideVariants = {
  enter: (direction) => ({ x: direction > 0 ? '100vw' : '-100vw', opacity: 0 }),
  center: { zIndex: 1, x: 0, opacity: 1 },
  exit: (direction) => ({ zIndex: 0, x: direction < 0 ? '100vw' : '-100vw', opacity: 0 }),
};

function ContactPage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const slides = [
    <GeneralInquirySlide key="general" />,
    <PublicationInquirySlide key="publication" />,
    <LocationsSlide key="locations" />,
  ];

  const setSlide = (newSlide) => {
    const newDirection = newSlide > activeSlide ? 1 : -1;
    setDirection(newDirection);
    setActiveSlide(newSlide);
  };

  return (
    <>
      <ContactTabNavigation activeSlide={activeSlide} setActiveSlide={setSlide} />
      <Container
        maxWidth={false}
        disableGutters
        sx={{
          height: 'calc(100vh - 64px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={activeSlide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ x: { type: "spring", stiffness: 300, damping: 30 }, opacity: { duration: 0.2 } }}
            style={{
              position: 'absolute',
              width: '100%',
              padding: '0 5%',
            }}
          >
            {slides[activeSlide]}
          </motion.div>
        </AnimatePresence>
      </Container>
    </>
  );
}

export default ContactPage;