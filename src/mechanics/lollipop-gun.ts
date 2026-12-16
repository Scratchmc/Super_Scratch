import type { MechanicFactory } from './registry';

export const lollipopGun: MechanicFactory = ({ say, shoot, play }) => {
  const collected = new Set<string>();
  return {
    event(event) {
      if (event.type === 'collect' && /^lolly-[123]$/.test(event.id)) {
        collected.add(event.id);
        play?.('lolly');
      }
      if (
        event.type === 'input' &&
        event.controls.interact &&
        collected.size === 3 &&
        shoot?.('teckelbaas')
      ) {
        play?.('lolly-shot');
        say('Lolly afgevuurd!');
      }
    },
  };
};
