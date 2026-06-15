import { Router, type IRouter } from "express";
import healthRouter from "./health";
import bookingsRouter from "./bookings";
import menuRouter from "./menu";
import galleryRouter from "./gallery";
import testimonialsRouter from "./testimonials";
import adminRouter from "./admin";
import contactRouter from "./contact";

const router: IRouter = Router();

router.use(healthRouter);
router.use(bookingsRouter);
router.use(menuRouter);
router.use(galleryRouter);
router.use(testimonialsRouter);
router.use(adminRouter);
router.use(contactRouter);

export default router;
