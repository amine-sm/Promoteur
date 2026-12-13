const r=require('express').Router();const c=require('../controllers/admin.controller');const {protect,adminOnly}=require('../middleware/auth');const upload=require('../middleware/upload');
r.use(protect,adminOnly);
r.get('/dashboard',c.dashboard);
r.get('/promotions',c.listPromotions);r.post('/promotions',c.createPromotion);r.put('/promotions/:id',c.updatePromotion);r.delete('/promotions/:id',c.deletePromotion);
r.post('/promotions/:id/typologies',c.upsertTypology);r.put('/typologies/:id',c.updateTypology);r.delete('/typologies/:id',c.deleteTypology);r.post('/typologies/:id/rooms',c.addRooms);
r.post('/promotions/:id/media',upload.array('files',20),c.uploadMedia);r.delete('/media/:mediaId',c.deleteMedia);r.put('/promotions/:id/media/:mediaId/cover',c.setCover);
r.get('/messages',c.listMessages);r.patch('/messages/:id',c.updateMessage);r.delete('/messages/:id',c.deleteMessage);
r.get('/settings',c.getSettings);r.put('/settings',c.updateSettings);
module.exports=r;
