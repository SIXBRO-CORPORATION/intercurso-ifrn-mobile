import { ManagementGuard } from '@/features/management';
import { ComingSoonScreen } from '@/features/shell';

export default function Route() {
    return (
        <ManagementGuard>
            <ComingSoonScreen title="Inscrições" />
        </ManagementGuard>
    );
}
