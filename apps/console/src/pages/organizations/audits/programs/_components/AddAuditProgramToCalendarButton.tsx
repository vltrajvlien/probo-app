// Copyright (c) 2026 Probo Inc <hello@probo.com>.
//
// Permission is hereby granted, free of charge, to any person obtaining a copy
// of this software and associated documentation files (the "Software"), to deal
// in the Software without restriction, including without limitation the rights
// to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
// copies of the Software, and to permit persons to whom the Software is
// furnished to do so, subject to the following conditions:
//
// The above copyright notice and this permission notice shall be included in
// all copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
// IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
// FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
// AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
// LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
// OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
// SOFTWARE.

import { CalendarPlusIcon, DownloadSimpleIcon, LinkSimpleIcon } from "@phosphor-icons/react";
import { Button } from "@probo/ui/src/v2/Button/Button";
import { Dropdown } from "@probo/ui/src/v2/Dropdown/Dropdown";
import { DropdownItem } from "@probo/ui/src/v2/Dropdown/DropdownItem";
import { DropdownPopup } from "@probo/ui/src/v2/Dropdown/DropdownPopup";
import { DropdownTrigger } from "@probo/ui/src/v2/Dropdown/DropdownTrigger";
import { useTranslation } from "react-i18next";

import { useAuditProgramCalendarExport } from "../_lib/useAuditProgramCalendarExport";

interface AddAuditProgramToCalendarButtonProps {
  auditProgramId: string;
}

export function AddAuditProgramToCalendarButton({
  auditProgramId,
}: AddAuditProgramToCalendarButtonProps) {
  const { t } = useTranslation("organizations/audits/programs");
  const { exportCalendar, copyCalendarFeedUrl, isExporting } = useAuditProgramCalendarExport();

  return (
    <Dropdown>
      <DropdownTrigger
        render={(
          <Button
            variant="soft"
            color="neutral"
            iconStart={<CalendarPlusIcon />}
            disabled={isExporting}
          >
            {t("auditPrograms.details.actions.addToCalendar")}
          </Button>
        )}
      />
      <DropdownPopup align="end">
        <DropdownItem
          disabled={isExporting}
          onClick={() => void exportCalendar(auditProgramId).catch(() => {})}
        >
          <DownloadSimpleIcon />
          {t("auditPrograms.details.actions.downloadIcs")}
        </DropdownItem>
        <DropdownItem
          disabled={isExporting}
          onClick={() => void copyCalendarFeedUrl(auditProgramId).catch(() => {})}
        >
          <LinkSimpleIcon />
          {t("auditPrograms.details.actions.copyWebcalUrl")}
        </DropdownItem>
      </DropdownPopup>
    </Dropdown>
  );
}
