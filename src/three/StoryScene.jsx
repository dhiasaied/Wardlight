import { LabStage } from './Stage.jsx';
import { Person } from './labs/CareLabs.jsx';
export default function StoryScene({ look, colour, name, label }) { return <LabStage colour={colour.tint} label={label} camera={[0.25, 1.55, 4.0]} look={[0, 0.95, 0]} width={2.5}><Person look={look} colour={colour} k={name} /></LabStage>; }
