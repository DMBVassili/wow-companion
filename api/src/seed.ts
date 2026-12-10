import 'reflect-metadata';
import { AppDataSource } from './data-source';
import { Faction } from './entities/faction.entity';
import { Race } from './entities/race.entity';
import { Class } from './entities/class.entity';
import { RuleSet } from './entities/rule-set.entity';
import { Server } from './entities/server.entity';
import { Profession } from './entities/profession.entity';
import {
  FACTIONS,
  RACES,
  CLASSES,
  RULE_SETS,
  SERVERS,
  PROFESSIONS,
} from './seed-data';

async function seed() {
  await AppDataSource.initialize();

  try {
    let insertedCount = 0;

    // 1. Factions
    const factionRepo = AppDataSource.getRepository(Faction);
    await factionRepo.upsert(
      FACTIONS.map((name) => ({ name })),
      ['name'],
    );
    insertedCount += FACTIONS.length;

    // 2. Races
    const raceRepo = AppDataSource.getRepository(Race);
    await raceRepo.upsert(
      RACES.map((name) => ({ name })),
      ['name'],
    );
    insertedCount += RACES.length;

    // 3. Classes
    const classRepo = AppDataSource.getRepository(Class);
    await classRepo.upsert(
      CLASSES.map((name) => ({ name })),
      ['name'],
    );
    insertedCount += CLASSES.length;

    // 4. Ensembles de règles (RuleSet avant Server car Server en dépend)
    const ruleSetRepo = AppDataSource.getRepository(RuleSet);
    await ruleSetRepo.upsert(
      RULE_SETS.map((name) => ({ name })),
      ['name'],
    );
    insertedCount += RULE_SETS.length;

    // 5. Métiers
    const professionRepo = AppDataSource.getRepository(Profession);
    await professionRepo.upsert(
      PROFESSIONS.map((prof) => ({ name: prof.name, type: prof.type })),
      ['name'],
    );
    insertedCount += PROFESSIONS.length;

    // 6. Serveurs (recherche préalable du RuleSet puis vérification d'existence)
    const serverRepo = AppDataSource.getRepository(Server);
    for (const srv of SERVERS) {
      const ruleSet = await ruleSetRepo.findOneBy({ name: srv.ruleSetName });
      if (!ruleSet) {
        console.warn(`RuleSet "${srv.ruleSetName}" introuvable, serveur ignoré.`);
        continue;
      }

      const existingServer = await serverRepo.findOneBy({
        region: srv.region,
        ruleSet: { id: ruleSet.id },
      });

      if (!existingServer) {
        const newServer = serverRepo.create({
          region: srv.region,
          displayName: srv.displayName,
          ruleSet,
        });
        await serverRepo.save(newServer);
        insertedCount += 1;
      }
    }

    console.log(`Seed terminé avec succès (${insertedCount} entrées traitées/insérées).`);
  } finally {
    await AppDataSource.destroy();
  }
}

seed().catch((error) => {
  console.error('Erreur lors du seed :', error);
  process.exit(1);
});
