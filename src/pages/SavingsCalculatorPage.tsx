import { useCallback, useMemo } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Border, NavigationBar, Spacing, Tab } from 'tosslib';
import { SavingsGoalForm } from '../components/SavingsGoalForm';
import { ROUTES, type TabType } from '../constants/routes';
import { useSavings } from '../contexts/SavingsContext';

const MESSAGE_STYLE = { padding: '20px', textAlign: 'center' } as const;
const ERROR_STYLE = { padding: '20px', textAlign: 'center', color: 'red' } as const;

interface PageLayoutProps {
  children: React.ReactNode;
}

function PageLayout({ children }: PageLayoutProps) {
  return (
    <>
      <NavigationBar title="적금 계산기" />
      <Spacing size={16} />
      {children}
    </>
  );
}

/**
 * 적금 계산기 레이아웃 페이지
 *
 * 상품 목록과 계산 결과 탭을 관리하며,
 * URL 기반 라우팅을 통해 하위 페이지를 렌더링합니다.
 */
export function SavingsCalculatorPage() {
  const { isLoading, error, savingsGoal, handleGoalChange } = useSavings();
  const location = useLocation();
  const navigate = useNavigate();

  const activeTab: TabType = useMemo(() => {
    return location.pathname === ROUTES.ROOT || location.pathname === ROUTES.PRODUCTS ? 'products' : 'results';
  }, [location.pathname]);

  const handleTabChange = useCallback(
    (value: string) => {
      navigate(value === 'products' ? ROUTES.PRODUCTS : ROUTES.RESULTS);
    },
    [navigate]
  );

  if (isLoading) {
    return (
      <PageLayout>
        <div style={MESSAGE_STYLE}>상품 정보를 불러오는 중...</div>
      </PageLayout>
    );
  }

  if (error) {
    return (
      <PageLayout>
        <div style={ERROR_STYLE}>{error}</div>
      </PageLayout>
    );
  }

  return (
    <>
      <NavigationBar title="적금 계산기" />

      <Spacing size={16} />

      <SavingsGoalForm goal={savingsGoal} onGoalChange={handleGoalChange} />

      <Spacing size={24} />
      <Border height={16} />
      <Spacing size={8} />

      <Tab onChange={handleTabChange}>
        <Tab.Item value="products" selected={activeTab === 'products'}>
          적금 상품
        </Tab.Item>
        <Tab.Item value="results" selected={activeTab === 'results'}>
          계산 결과
        </Tab.Item>
      </Tab>

      <Outlet />
    </>
  );
}
