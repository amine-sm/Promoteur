CREATE DATABASE IF NOT EXISTS promotion_immobiliere CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE promotion_immobiliere;

CREATE TABLE IF NOT EXISTS admins (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 email VARCHAR(190) NOT NULL UNIQUE,password_hash VARCHAR(255) NOT NULL,
 full_name VARCHAR(160) NOT NULL,role ENUM('admin','editor') NOT NULL DEFAULT 'admin',
 is_active TINYINT(1) NOT NULL DEFAULT 1,last_login_at DATETIME NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS promotions (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
 slug VARCHAR(160) NOT NULL UNIQUE,name VARCHAR(190) NOT NULL,
 surtitle VARCHAR(255) NULL,tagline TEXT NULL,commune VARCHAR(190) NULL,address TEXT NULL,
 status ENUM('preparation','travaux','livre') NOT NULL DEFAULT 'preparation',
 building_description TEXT NULL,delivery_date VARCHAR(100) NULL,
 is_published TINYINT(1) NOT NULL DEFAULT 1,sort_order INT NOT NULL DEFAULT 0,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS typologies (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,promotion_id BIGINT UNSIGNED NOT NULL,
 label VARCHAR(30) NOT NULL,surface DECIMAL(9,2) NULL,description TEXT NULL,
 highlights JSON NULL,sort_order INT NOT NULL DEFAULT 0,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 CONSTRAINT fk_typology_promotion FOREIGN KEY(promotion_id) REFERENCES promotions(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS typology_rooms (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,typology_id BIGINT UNSIGNED NOT NULL,
 room_name VARCHAR(120) NOT NULL,surface DECIMAL(9,2) NULL,sort_order INT NOT NULL DEFAULT 0,
 CONSTRAINT fk_room_typology FOREIGN KEY(typology_id) REFERENCES typologies(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS media (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,promotion_id BIGINT UNSIGNED NOT NULL,
 typology_id BIGINT UNSIGNED NULL,category ENUM('cover','gallery','plan','3d','facade','document','other') NOT NULL DEFAULT 'gallery',
 file_name VARCHAR(255) NOT NULL,image_url VARCHAR(600) NOT NULL,mime_type VARCHAR(120) NULL,
 file_size BIGINT UNSIGNED NULL,alt_text VARCHAR(255) NULL,is_cover TINYINT(1) NOT NULL DEFAULT 0,
 sort_order INT NOT NULL DEFAULT 0,created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
 CONSTRAINT fk_media_promotion FOREIGN KEY(promotion_id) REFERENCES promotions(id) ON DELETE CASCADE,
 CONSTRAINT fk_media_typology FOREIGN KEY(typology_id) REFERENCES typologies(id) ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS project_steps (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,promotion_id BIGINT UNSIGNED NOT NULL,
 title VARCHAR(190) NOT NULL,description TEXT NULL,state ENUM('done','current','next') NOT NULL DEFAULT 'next',
 sort_order INT NOT NULL DEFAULT 0,
 CONSTRAINT fk_step_promotion FOREIGN KEY(promotion_id) REFERENCES promotions(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS promotion_features (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,promotion_id BIGINT UNSIGNED NOT NULL,
 title VARCHAR(190) NOT NULL,description TEXT NULL,sort_order INT NOT NULL DEFAULT 0,
 CONSTRAINT fk_feature_promotion FOREIGN KEY(promotion_id) REFERENCES promotions(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS contact_messages (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,name VARCHAR(160) NOT NULL,phone VARCHAR(60) NULL,
 email VARCHAR(190) NOT NULL,subject VARCHAR(255) NULL,message TEXT NOT NULL,
 promotion_slug VARCHAR(160) NULL,status ENUM('new','in_progress','answered','archived') NOT NULL DEFAULT 'new',
 ip_address VARCHAR(64) NULL,user_agent VARCHAR(500) NULL,
 created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS site_settings (
 id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,setting_key VARCHAR(120) NOT NULL UNIQUE,
 setting_value TEXT NULL,is_public TINYINT(1) NOT NULL DEFAULT 1,
 updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Seed des deux résidences : valeurs reprises du frontend fourni.
INSERT INTO promotions(slug,name,surtitle,tagline,commune,address,status,building_description,is_published,sort_order)
VALUES
('bir-el-djir','Résidence 1','Promotion R+9 · Bir El Djir',
'Un immeuble mixte au cœur de Bir El Djir : commerces en rez-de-chaussée, mezzanine professionnelle et appartements T2 / F3 aux étages.',
'Bir El Djir — Oran','Lot N° 119 B, Lotissement 336 lots','preparation',
'Maître d’ouvrage : KHELIFA CHAABANE. Maître d’œuvre : B.E.T Raba Djilali — Architecte agréé. Agrément N° 23526/14/19 L. Promotion immobilière en R+9 avec mezzanine et sous-sol parking.',1,1),
('elmordjane','Résidence ELMORDJANE','Immeuble d’angle · Commerces & logements',
'Une tour d’angle contemporaine : commerces et accès résidence en pied d’immeuble, loggias habillées de bois, attique vitré en couronnement.',
NULL,NULL,'preparation',
'Immeuble d’angle — commerces et logements. Rez-de-chaussée : commerces et accès résidence indépendant. Accès parking dédié. Typologies F3 et T4. Façades : pierre claire, bardage bois, panneaux sombres, garde-corps vitrés. Statut : En préparation. Maître d’œuvre : B.E.T Raba Djilali — Architecte agréé.',1,2)
ON DUPLICATE KEY UPDATE name=VALUES(name),surtitle=VALUES(surtitle),tagline=VALUES(tagline),commune=VALUES(commune),address=VALUES(address),building_description=VALUES(building_description);

INSERT INTO typologies(promotion_id,label,surface,description,highlights,sort_order)
SELECT p.id,'T2',55.60,'Un deux-pièces en longueur : cuisine ouverte sur le balcon, séjour dans son prolongement, puis la partie nuit avec chambre, dressing et salle d’eau.',
JSON_ARRAY('Cuisine ouverte avec comptoir et accès au balcon','Séjour dans le prolongement','Chambre avec dressing, salle d’eau à proximité'),1 FROM promotions p WHERE p.slug='bir-el-djir'
AND NOT EXISTS(SELECT 1 FROM typologies t WHERE t.promotion_id=p.id AND t.label='T2');
INSERT INTO typologies(promotion_id,label,surface,description,highlights,sort_order)
SELECT p.id,'F3',86.00,'Une partie jour en façade — séjour, hall séjour et grande cuisine — et une partie nuit au calme, avec deux chambres et des sanitaires séparés.',
JSON_ARRAY('Séjour sur balcon et hall séjour','Grande cuisine avec coin repas','Deux chambres, salle de bains et WC séparés'),2 FROM promotions p WHERE p.slug='bir-el-djir'
AND NOT EXISTS(SELECT 1 FROM typologies t WHERE t.promotion_id=p.id AND t.label='F3');
INSERT INTO typologies(promotion_id,label,surface,description,highlights,sort_order)
SELECT p.id,'F3',NULL,'Un trois-pièces compact : séjour, cuisine, deux chambres et sanitaire, distribués autour d’un hall central, avec balcon.',
JSON_ARRAY('Hall de distribution de 7,50 m²','Cuisine séparée de 11,20 m²','Deux chambres de 12,40 et 9,50 m²'),1 FROM promotions p WHERE p.slug='elmordjane'
AND NOT EXISTS(SELECT 1 FROM typologies t WHERE t.promotion_id=p.id AND t.label='F3');
INSERT INTO typologies(promotion_id,label,surface,description,highlights,sort_order)
SELECT p.id,'T4',NULL,'Un quatre-pièces généreux : grande pièce de vie ouverte, chambre suite et deux chambres, avec deux balcons.',
JSON_ARRAY('Cuisine ouverte sur le séjour (25 m²)','Chambre suite de 17,53 m² avec salle d’eau','Deux balcons'),2 FROM promotions p WHERE p.slug='elmordjane'
AND NOT EXISTS(SELECT 1 FROM typologies t WHERE t.promotion_id=p.id AND t.label='T4');

-- Détails des pièces exacts du frontend.
INSERT INTO typology_rooms(typology_id,room_name,surface,sort_order)
SELECT t.id,x.room_name,x.surface,x.pos FROM typologies t JOIN (
 SELECT 'bir-el-djir' slug,'T2' label,'Séjour' room_name,15.10 surface,1 pos UNION ALL
 SELECT 'bir-el-djir','T2','Cuisine',12.50,2 UNION ALL SELECT 'bir-el-djir','T2','Chambre',15.20,3 UNION ALL SELECT 'bir-el-djir','T2','Sanitaire',4.23,4 UNION ALL SELECT 'bir-el-djir','T2','Dégagement',15.15,5 UNION ALL SELECT 'bir-el-djir','T2','Balcon',3.70,6 UNION ALL
 SELECT 'bir-el-djir','F3','Séjour',16.75,1 UNION ALL SELECT 'bir-el-djir','F3','Hall séjour',7.83,2 UNION ALL SELECT 'bir-el-djir','F3','Cuisine',13.34,3 UNION ALL SELECT 'bir-el-djir','F3','Chambre 1',14.00,4 UNION ALL SELECT 'bir-el-djir','F3','Chambre 2',13.05,5 UNION ALL SELECT 'bir-el-djir','F3','Salle de bains',3.12,6 UNION ALL SELECT 'bir-el-djir','F3','WC',2.04,7 UNION ALL SELECT 'bir-el-djir','F3','Dégagement',7.16,8 UNION ALL SELECT 'bir-el-djir','F3','Balcon',3.23,9 UNION ALL
 SELECT 'elmordjane','F3','Séjour',13.00,1 UNION ALL SELECT 'elmordjane','F3','Hall',7.50,2 UNION ALL SELECT 'elmordjane','F3','Cuisine',11.20,3 UNION ALL SELECT 'elmordjane','F3','Chambre 1',12.40,4 UNION ALL SELECT 'elmordjane','F3','Chambre 2',9.50,5 UNION ALL SELECT 'elmordjane','F3','Sanitaire',4.00,6 UNION ALL SELECT 'elmordjane','F3','Balcon',2.70,7 UNION ALL
 SELECT 'elmordjane','T4','Cuisine + séjour',25.00,1 UNION ALL SELECT 'elmordjane','T4','Hall',6.50,2 UNION ALL SELECT 'elmordjane','T4','Chambre suite',17.53,3 UNION ALL SELECT 'elmordjane','T4','Chambre 2',12.20,4 UNION ALL SELECT 'elmordjane','T4','Chambre 3',14.80,5 UNION ALL SELECT 'elmordjane','T4','Balcon 1',3.85,6 UNION ALL SELECT 'elmordjane','T4','Balcon 2',4.00,7
) x ON x.slug= (SELECT p.slug FROM promotions p WHERE p.id=t.promotion_id) AND x.label=t.label
WHERE NOT EXISTS(SELECT 1 FROM typology_rooms rr WHERE rr.typology_id=t.id);

-- Étapes du projet et atouts fournis dans les contenus du site.
INSERT INTO project_steps(promotion_id,title,description,state,sort_order)
SELECT p.id,x.title,x.description,x.state,x.pos FROM promotions p JOIN (
 SELECT 'bir-el-djir' slug,'Conception & études' title,'Plans, façades, perspectives' description,'done' state,1 pos UNION ALL
 SELECT 'bir-el-djir','Permis de construire','Instruction du dossier','current',2 UNION ALL
 SELECT 'bir-el-djir','Lancement des travaux','Gros œuvre puis second œuvre','next',3 UNION ALL
 SELECT 'bir-el-djir','Livraison','Remise des clés','next',4 UNION ALL
 SELECT 'elmordjane','Conception & études','Plans, façades, perspectives','current',1 UNION ALL
 SELECT 'elmordjane','Permis de construire','Instruction du dossier','next',2 UNION ALL
 SELECT 'elmordjane','Lancement des travaux','Gros œuvre puis second œuvre','next',3 UNION ALL
 SELECT 'elmordjane','Livraison','Remise des clés','next',4
) x ON x.slug=p.slug WHERE NOT EXISTS(SELECT 1 FROM project_steps s WHERE s.promotion_id=p.id);

INSERT INTO promotion_features(promotion_id,title,description,sort_order)
SELECT p.id,x.title,x.description,x.pos FROM promotions p JOIN (
 SELECT 'bir-el-djir' slug,'Accessibilité' title,'À environ 330 m du rond-point El Qods, avec une liaison rapide vers le boulevard structurant.' description,1 pos UNION ALL
 SELECT 'bir-el-djir','Desserte du terrain','Terrain en bordure de voie carrossable ; accès au parking en sous-sol directement depuis la rue.',2 UNION ALL
 SELECT 'bir-el-djir','Visibilité commerciale','Façade sur rue dans un secteur passant, idéale pour les commerces du RDC et de la mezzanine.',3 UNION ALL
 SELECT 'bir-el-djir','Gabarit compatible','Plusieurs immeubles R+10 existent alentour : le R+9 s’insère dans la silhouette du quartier.',4 UNION ALL
 SELECT 'bir-el-djir','Équipements de proximité','Mosquée El Qods, Archimède School, services et commerces : un quartier équipé et habité.',5 UNION ALL
 SELECT 'bir-el-djir','Réseaux (VRD)','Tissu urbain constitué : voirie, AEP, assainissement, électricité et gaz à proximité.',6
) x ON x.slug=p.slug WHERE NOT EXISTS(SELECT 1 FROM promotion_features f WHERE f.promotion_id=p.id);

INSERT INTO site_settings(setting_key,setting_value,is_public) VALUES
('company_name','B.E.T Raba Djilali',1),
('phone','05 49 90 03 66',1),
('phone_href','+213549900366',1),
('email','architecteradj@gmail.com',1),
('address','Lot N° 119 B, Lotissement 336 lots',1),
('commune','Bir El Djir — Oran',1),
('approval','N° 23526/14/19 L',1)
ON DUPLICATE KEY UPDATE setting_value=VALUES(setting_value);
